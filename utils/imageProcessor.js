/**
- Processes an image/croppedDataUrl to exact target dimensions
- and compresses it dynamically between targetMinKB and targetMaxKB.
 */
export async function processAndCompressImage(
  fileOrDataUrl,
  targetWidth = 350,
  targetHeight = 450,
  targetMaxKB = 50,
  targetMinKB = null
) {
  return new Promise((resolve, reject) => {
    const finalWidth = parseInt(targetWidth, 10) || 350;
    const finalHeight = parseInt(targetHeight, 10) || 450;
    const maxKB = parseInt(targetMaxKB, 10) || 50;

    // Adaptive fallback agar minKB provide na ho
    const minKB =
      targetMinKB !== null && targetMinKB !== undefined
        ? parseInt(targetMinKB, 10)
        : Math.max(4, Math.floor(maxKB * 0.25));

    const processImageElement = (img) => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = finalWidth;
        canvas.height = finalHeight;
        const ctx = canvas.getContext("2d");

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // Pure white background for official documents/signatures
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(0, 0, finalWidth, finalHeight);

        const srcWidth = img.naturalWidth || img.width;
        const srcHeight = img.naturalHeight || img.height;
        const srcRatio = srcWidth / srcHeight;
        const targetRatio = finalWidth / finalHeight;

        let renderWidth = finalWidth;
        let renderHeight = finalHeight;
        let offsetX = 0;
        let offsetY = 0;

        if (Math.abs(srcRatio - targetRatio) > 0.02) {
          if (srcRatio > targetRatio) {
            renderWidth = finalWidth;
            renderHeight = finalWidth / srcRatio;
            offsetY = (finalHeight - renderHeight) / 2;
          } else {
            renderHeight = finalHeight;
            renderWidth = finalHeight * srcRatio;
            offsetX = (finalWidth - renderWidth) / 2;
          }
        }

        ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);

        // Safe margin (binary 1024 vs decimal 1000 & OS rounding protection)
        const maxBytes = Math.floor(maxKB * 1024 * 0.96);
        const getBytes = (dataUrl) => {
          const base64 = dataUrl.split(",")[1] || dataUrl;
          const pad = (base64.match(/=+$/) || [""])[0].length;
          return (base64.length * 3) / 4 - pad;
        };

        // 1. Binary Search + Dimension Fallback (strictly <= maxBytes)
        let workingCanvas = canvas;
        let bestDataUrl = null;
        let bestBytes = Infinity;

        for (let scaleStep = 0; scaleStep < 6; scaleStep++) {
          let low = 0.08;
          let high = 0.95;
          let fitDataUrl = null;
          let fitBytes = Infinity;

          for (let i = 0; i < 9; i++) {
            const mid = (low + high) / 2;
            const candidate = workingCanvas.toDataURL("image/jpeg", mid);
            const bytes = getBytes(candidate);

            if (bytes <= maxBytes) {
              fitDataUrl = candidate;
              fitBytes = bytes;
              low = mid;
            } else {
              high = mid;
            }
          }

          if (fitDataUrl) {
            bestDataUrl = fitDataUrl;
            bestBytes = fitBytes;
            break;
          }

          // Agar lowest quality pe bhi > maxBytes hai, toh dimensions 0.85x scale karo
          const nextCanvas = document.createElement("canvas");
          nextCanvas.width = Math.max(120, Math.round(workingCanvas.width * 0.85));
          nextCanvas.height = Math.max(120, Math.round(workingCanvas.height * 0.85));
          const nextCtx = nextCanvas.getContext("2d");
          nextCtx.imageSmoothingEnabled = true;
          nextCtx.imageSmoothingQuality = "high";
          nextCtx.fillStyle = "#FFFFFF";
          nextCtx.fillRect(0, 0, nextCanvas.width, nextCanvas.height);
          nextCtx.drawImage(workingCanvas, 0, 0, nextCanvas.width, nextCanvas.height);
          workingCanvas = nextCanvas;
        }

        if (!bestDataUrl) {
          bestDataUrl = workingCanvas.toDataURL("image/jpeg", 0.08);
          bestBytes = getBytes(bestDataUrl);
        }

        let bestSizeKB = Math.max(1, Math.floor(bestBytes / 1024));

        // 2. Minimum KB Auto-Padding (cap se bahar na jaaye)
        if (bestSizeKB < minKB && maxKB > minKB) {
          const targetKB = Math.min(
            maxKB - 1,
            minKB + Math.max(1, Math.floor((maxKB - minKB) * 0.2))
          );
          const paddedUrl = padJpegToTargetBytes(bestDataUrl, targetKB * 1024);
          const paddedBytes = getBytes(paddedUrl);
          if (paddedBytes <= maxBytes) {
            bestDataUrl = paddedUrl;
            bestSizeKB = Math.max(1, Math.floor(paddedBytes / 1024));
          }
        }

        resolve({
          dataUrl: bestDataUrl,
          sizeKB: bestSizeKB,
          width: finalWidth,
          height: finalHeight,
        });
      } catch (error) {
        reject(error);
      }
    };

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => processImageElement(img);
    img.onerror = () => reject(new Error("Failed to load image source."));

    if (typeof fileOrDataUrl === "string") {
      img.src = fileOrDataUrl;
    } else if (fileOrDataUrl instanceof Blob || fileOrDataUrl instanceof File) {
      const reader = new FileReader();
      reader.onload = (e) => {
        img.src = e.target.result;
      };
      reader.onerror = () => reject(new Error("Failed to read file."));
      reader.readAsDataURL(fileOrDataUrl);
    } else {
      reject(new Error("Invalid image source provided."));
    }
  });
}

/**
- Adds valid safe JPEG comment marker padding to reach minimum required bytes
 */
function padJpegToTargetBytes(jpegDataUrl, targetBytes) {
  try {
    const parts = jpegDataUrl.split(",");
    const binStr = atob(parts[1] || parts[0]);
    const currentLen = binStr.length;

    if (currentLen >= targetBytes) return jpegDataUrl;

    const bytes = new Uint8Array(currentLen);
    for (let i = 0; i < currentLen; i++) {
      bytes[i] = binStr.charCodeAt(i);
    }

    const neededPadding = targetBytes - currentLen;
    const comLength = Math.min(neededPadding + 2, 65500);

    const padded = new Uint8Array(bytes.length + comLength + 2);
    // SOI marker (FF D8)
    padded[0] = bytes[0];
    padded[1] = bytes[1];

    // COM marker (FF FE)
    padded[2] = 0xff;
    padded[3] = 0xfe;
    padded[4] = (comLength >> 8) & 0xff;
    padded[5] = comLength & 0xff;

    // Fill comment payload with safe spaces (0x20)
    padded.fill(0x20, 6, 4 + comLength);

    // Copy original rest of jpeg
    padded.set(bytes.subarray(2), 4 + comLength);

    let binary = "";
    const chunk = 8192;
    for (let i = 0; i < padded.length; i += chunk) {
      binary += String.fromCharCode.apply(null, padded.subarray(i, i + chunk));
    }
    return "data:image/jpeg;base64," + btoa(binary);
  } catch (err) {
    console.error("Padding failed, returning original:", err);
    return jpegDataUrl;
  }
}

/**
- Accurate Base64 payload size in KB calculation
 */
export function getBase64SizeInKB(base64String) {
  if (!base64String || typeof base64String !== "string") return 0;
  const parts = base64String.split(",");
  const base64Data = parts[1] || parts[0];
  const padding = (base64Data.match(/=+$/) || [""])[0].length;
  const bytes = (base64Data.length * 3) / 4 - padding;
  return Math.max(1, Math.round(bytes / 1024));
}