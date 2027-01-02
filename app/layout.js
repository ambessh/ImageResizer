import "./globals.css";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://www.resizewala.in"),
  title: "ResizeWala - Official Exam Photo & Signature Resizer",
  description:
    "Resize and compress government exam documents strictly under official KB and dimension limits.",
  icons: {
    icon: [{ url: "/icon.png?v=3", type: "image/png" }],
    apple: "/icon.png?v=3",
  },
  verification: {
    google: "9NB-yZlDL565jh1Ivvz-u6-BVTmMx3jAqgKvZicLteY",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1184717359418285"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}