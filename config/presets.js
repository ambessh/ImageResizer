// src/config/presets.js

export const PRESETS = [
  // 1. JEE Main / NEET (NTA)
  {
    id: "jee-neet",
    title: "JEE Main / NEET (NTA)",
    category: "Entrance",
    slug: "jee-neet-document-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (80% Face, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 400,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (Black Ink)",
      },
      {
        id: "thumb",
        label: "Fingers & Thumb Impression",
        width: 400,
        height: 300,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "Horizontal (10 KB - 200 KB)",
      },
    ],
  },

  // 2. SSC (CGL / CHSL / MTS / GD)
  {
    id: "ssc-exams",
    title: "SSC (CGL / CHSL / GD / MTS)",
    category: "Staff Selection",
    slug: "ssc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "4.0 x 2.0 cm (10 - 20 KB)",
      },
    ],
  },

  // 3. UPSC (Civil Services IAS / CDS / NDA)
  {
    id: "upsc-cse",
    title: "UPSC (IAS / NDA / CDS)",
    category: "Central Govt",
    slug: "upsc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 400,
        height: 400,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "Square (Min 350x350, 20-200 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 400,
        height: 400,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "Clear Signature on White Paper (20-100 KB)",
      },
    ],
  },

  // 4. Banking (IBPS PO, Clerk & SBI)
  {
    id: "ibps-sbi-bank",
    title: "Banking (IBPS PO/Clerk & SBI)",
    category: "Banking",
    slug: "ibps-sbi-bank-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (Light Background)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (Running Letters)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.0 x 3.0 cm (240x240 px)",
      },
      {
        id: "hand-decl",
        label: "Handwritten Declaration",
        width: 800,
        height: 400,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "White Paper Black Ink (50-100 KB)",
      },
    ],
  },

  // 5. Railway RRB (NTPC, Group D, ALP, JE)
  {
    id: "railway-rrb",
    title: "Railway RRB (NTPC / Group D / ALP)",
    category: "Railways",
    slug: "railway-rrb-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (350x450 px, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (Running Handwriting)",
      },
    ],
  },

  // 6. Global US & Schengen Visa
  {
    id: "us-schengen-visa",
    title: "US DS-160 & Schengen Visa",
    category: "Identity",
    slug: "us-schengen-visa-photo-resizer",
    subDocs: [
      {
        id: "us-visa",
        label: "US DS-160 Visa (2x2 inch)",
        width: 600,
        height: 600,
        maxKB: 240,
        minKB: 20,
        dimensionsLabel: "2x2 inch (600x600 px, Plain White BG)",
      },
      {
        id: "schengen-visa",
        label: "Schengen & European Visa",
        width: 413,
        height: 531,
        maxKB: 300,
        minKB: 30,
        dimensionsLabel: "35 x 45 mm (Close up head & neck)",
      },
    ],
  },

  // 7. UP Police (Constable / SI / Computer Operator)
  {
    id: "up-police",
    title: "UP Police Constable / SI (UPPRPB)",
    category: "State Police",
    slug: "up-police-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "35 x 45 mm (White/Grey BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 200,
        height: 80,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "200 x 80 px (Black Ink Only)",
      },
    ],
  },

  // 8. GATE / IIT JAM
  {
    id: "gate-exam",
    title: "GATE / IIT JAM",
    category: "Entrance",
    slug: "gate-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 480,
        height: 640,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "480 x 640 px (3.5 x 4.5 cm ratio)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 560,
        height: 160,
        maxKB: 150,
        minKB: 10,
        dimensionsLabel: "Aspect Ratio ~3.5:1 (Dark Ink)",
      },
    ],
  },

  // 9. PAN Card (NSDL & UTIITSL)
  {
    id: "pan-card",
    title: "PAN Card (NSDL & UTIITSL)",
    category: "Identity",
    slug: "pan-card-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (213x213)",
        width: 213,
        height: 213,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "213 x 213 px (300 DPI, Max 50KB)",
      },
      {
        id: "sign",
        label: "Signature (400x200)",
        width: 400,
        height: 200,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "400 x 200 px (2:1 Ratio, Max 50KB)",
      },
    ],
  },

  // 10. Indian Passport / Visa Application
  {
    id: "passport-india",
    title: "Indian Passport (Sewa Portal)",
    category: "Identity",
    slug: "indian-passport-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Square)",
        width: 600,
        height: 600,
        maxKB: 300,
        minKB: 20,
        dimensionsLabel: "5.1 x 5.1 cm (2x2 inch, White BG)",
      },
    ],
  },

  // 11. India Post GDS (Gramin Dak Sevak)
  {
    id: "india-post-gds",
    title: "India Post GDS Recruitment",
    category: "Central Govt",
    slug: "india-post-gds-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB)",
      },
    ],
  },

  // 12. BPSC / Bihar Police / CSBC
  {
    id: "bihar-exams",
    title: "Bihar BPSC & CSBC Police",
    category: "State PSC",
    slug: "bihar-bpsc-police-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB)",
      },
      {
        id: "sign-eng",
        label: "Signature (English)",
        width: 200,
        height: 100,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "Running English Script (10 - 20 KB)",
      },
      {
        id: "sign-hindi",
        label: "Signature (Hindi)",
        width: 200,
        height: 100,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "Hindi Devnagari Script (10 - 20 KB)",
      },
    ],
  },

  // 13. MPSC Maharashtra (State & Combined)
  {
    id: "mpsc-maharashtra",
    title: "MPSC (Maharashtra State Service)",
    category: "State PSC",
    slug: "mpsc-maharashtra-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 275,
        height: 354,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (275x354 px, 20-50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 275,
        height: 118,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (275x118 px, 10-50 KB)",
      },
    ],
  },

  // 14. TNPSC (Tamil Nadu OTR & Group Exams)
  {
    id: "tnpsc-tamil-nadu",
    title: "TNPSC OTR (Tamil Nadu)",
    category: "State PSC",
    slug: "tnpsc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "OTR Photograph",
        width: 275,
        height: 354,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB, 200 DPI)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 275,
        height: 118,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "4.0 x 2.0 cm (10 - 20 KB, Black Ink)",
      },
    ],
  },

  // 15. CTET / State TET (Teaching Entrance)
  {
    id: "ctet-exam",
    title: "CTET & State TET (Teaching)",
    category: "Teaching",
    slug: "ctet-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 100 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 3,
        dimensionsLabel: "3.5 x 1.5 cm (3 - 30 KB)",
      },
    ],
  },

  // 16. Defence / Agniveer (Army, Air Force, Navy)
  {
    id: "agniveer-defence",
    title: "Agniveer & Defence (Army / IAF / Navy)",
    category: "Defence",
    slug: "agniveer-defence-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 50 KB, Light BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 280,
        height: 120,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "Running Signature (10 - 20 KB)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "Clear Thumb Impression (10 - 20 KB)",
      },
    ],
  },

  // 17. Driving Licence & Sarathi (Parivahan Portal)
  {
    id: "driving-licence-sarathi",
    title: "Driving Licence (Parivahan Sarathi)",
    category: "Identity",
    slug: "driving-licence-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "35 x 45 mm (Strict Max 20 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 280,
        height: 120,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "Strict Max 20 KB (Black Ink)",
      },
    ],
  },

  // 18. Rajasthan Govt (RSMSSB / RPSC / SSO Portal)
  {
    id: "rajasthan-exams",
    title: "Rajasthan RSMSSB & RPSC (SSO)",
    category: "State PSC",
    slug: "rajasthan-rsmssb-rpsc-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "200 x 230 px (50 - 100 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 280,
        height: 120,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "280 x 120 px (20 - 50 KB)",
      },
    ],
  },

  // 19. CUET UG / PG (NTA Entrance)
  {
    id: "cuet-nta",
    title: "CUET UG / PG (NTA Portal)",
    category: "Entrance",
    slug: "cuet-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (80% Face Without Mask)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 400,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (White Paper Black Ink)",
      },
    ],
  },

  // 20. UGC NET / CSIR NET (NTA)
  {
    id: "ugc-net",
    title: "UGC NET / CSIR NET (NTA)",
    category: "Entrance",
    slug: "ugc-net-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 200 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 400,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (4 - 30 KB, Black Ink)",
      },
    ],
  },

  // 21. MP Online / MP ESB (PEB Vyapam)
  {
    id: "mp-esb-vyapam",
    title: "MP ESB / Vyapam (MP Online)",
    category: "State PSC",
    slug: "mp-esb-vyapam-photo-resizer",
    subDocs: [
      {
        id: "template",
        label: "Profile Template (Photo + Sign + Dec)",
        width: 700,
        height: 900,
        maxKB: 220,
        minKB: 50,
        dimensionsLabel: "Standard MP Vyapam Profile Slip (50 - 220 KB)",
      },
      {
        id: "photo",
        label: "Individual Photo (With Name & Date)",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (Name & Date at Bottom)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 250,
        height: 120,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Clear Signature on White Box",
      },
    ],
  },

  // 22. Voter ID Card (NVSP / ECI Portal)
  {
    id: "voter-id-eci",
    title: "Voter ID Card (Election Commission)",
    category: "Identity",
    slug: "voter-id-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 400,
        height: 500,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (Max 200 KB, White BG)",
      },
    ],
  },

  // 23. Ayushman Card / ABHA (PM-JAY)
  {
    id: "ayushman-card-abha",
    title: "Ayushman Card & ABHA (PM-JAY)",
    category: "Identity",
    slug: "ayushman-card-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 300,
        height: 300,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Square (300 x 300 px, 10 - 50 KB)",
      },
    ],
  },

  // 24. UKSSSC & UKPSC (Uttarakhand Govt)
  {
    id: "uttarakhand-exams",
    title: "Uttarakhand UKSSSC & UKPSC",
    category: "State PSC",
    slug: "uksssc-ukpsc-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 150,
        height: 200,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "150 x 200 px (20 - 50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 150,
        height: 100,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "150 x 100 px (10 - 50 KB)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 150,
        height: 100,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "150 x 100 px (10 - 50 KB)",
      },
    ],
  },

  // 25. West Bengal WBPSC & WB Police
  {
    id: "wb-exams",
    title: "West Bengal WBPSC & WB Police",
    category: "State PSC",
    slug: "wbpsc-wb-police-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 250,
        height: 100,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "Running Signature (5 - 20 KB)",
      },
    ],
  },

  // 26. KVS & NVS Recruitment
  {
    id: "kvs-nvs-teaching",
    title: "KVS / NVS Teacher Recruitment",
    category: "Teaching",
    slug: "kvs-nvs-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 80,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 80 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (4 - 30 KB)",
      },
    ],
  },

  // 27. DSSSB (Delhi Subordinate Services)
  {
    id: "dsssb-delhi",
    title: "DSSSB (Delhi Govt Recruitment)",
    category: "Staff Selection",
    slug: "dsssb-delhi-photo-resizer",
    subDocs: [
      {
        id: "postcard",
        label: "Postcard Size Photo (5x7 inch)",
        width: 480,
        height: 672,
        maxKB: 300,
        minKB: 50,
        dimensionsLabel: "5 x 7 inch Postcard (50 - 300 KB)",
      },
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 110,
        maxKB: 40,
        minKB: 10,
        dimensionsLabel: "140 x 110 px (10 - 40 KB)",
      },
      {
        id: "thumb-left",
        label: "Left Thumb Impression",
        width: 110,
        height: 140,
        maxKB: 40,
        minKB: 10,
        dimensionsLabel: "110 x 140 px (10 - 40 KB)",
      },
      {
        id: "thumb-right",
        label: "Right Thumb Impression",
        width: 110,
        height: 140,
        maxKB: 40,
        minKB: 10,
        dimensionsLabel: "110 x 140 px (10 - 40 KB)",
      },
    ],
  },
  // 28 Aadhaar Card / ID Proof
  {
    id: "aadhaar-id-proof",
    title: "Aadhaar Card / Identity Proof",
    category: "Identity",
    slug: "aadhaar-card-id-resizer",
    subDocs: [
      {
        id: "front-back",
        label: "Front / Full Card (Single Side)",
        width: 1050,
        height: 650,
        maxKB: 200,
        minKB: 50,
        dimensionsLabel: "Standard ID Card (50 KB - 200 KB)",
      },
      {
        id: "combined",
        label: "Both Sides Combined (Front + Back)",
        width: 1200,
        height: 800,
        maxKB: 300,
        minKB: 50,
        dimensionsLabel: "Merged Copy (50 KB - 300 KB)",
      },
      {
        id: "pdf-crop",
        label: "e-Aadhaar Cutout",
        width: 1000,
        height: 600,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "Govt Portal Upload (Under 100 KB)",
      },
    ],
  },
  // ==================== NEW PRESETS (29–72) ====================

  // --- A. HIGH-VOLUME KB & STANDARD UTILITY SLUGS (SEO Traffic Drivers) ---

  // 29. Resize Photo to 20 KB
  {
    id: "resize-photo-20kb",
    title: "Resize Photo to 20 KB",
    category: "Quick KB Tools",
    slug: "resize-photo-to-20kb",
    subDocs: [
      {
        id: "photo-20kb-passport",
        label: "Passport Photo (Under 20 KB)",
        width: 200,
        height: 230,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 20 KB, JPG)",
      },
      {
        id: "photo-20kb-square",
        label: "Square Photo (Under 20 KB)",
        width: 200,
        height: 200,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "200 x 200 px (10 - 20 KB, JPG)",
      },
    ],
  },

  // 30. Resize Photo to 50 KB
  {
    id: "resize-photo-50kb",
    title: "Resize Photo to 50 KB",
    category: "Quick KB Tools",
    slug: "resize-photo-to-50kb",
    subDocs: [
      {
        id: "photo-50kb-passport",
        label: "Passport Photo (20 - 50 KB)",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB, JPG)",
      },
      {
        id: "photo-50kb-compact",
        label: "Form Photo (200x230 px, 20-50 KB)",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, JPG)",
      },
    ],
  },

  // 31. Resize Photo to 100 KB
  {
    id: "resize-photo-100kb",
    title: "Resize Photo to 100 KB",
    category: "Quick KB Tools",
    slug: "resize-photo-to-100kb",
    subDocs: [
      {
        id: "photo-100kb",
        label: "Photo Under 100 KB (50 - 100 KB)",
        width: 413,
        height: 531,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (300 DPI, Max 100 KB)",
      },
      {
        id: "doc-100kb",
        label: "Document / Certificate (Under 100 KB)",
        width: 1000,
        height: 700,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "Landscape Scan (20 - 100 KB)",
      },
    ],
  },

  // 32. Signature Resize (10 KB - 20 KB)
  {
    id: "signature-resizer-10-20kb",
    title: "Signature Resize (10 - 20 KB)",
    category: "Quick KB Tools",
    slug: "signature-resize-10kb-to-20kb",
    subDocs: [
      {
        id: "sign-140x60",
        label: "Standard Signature (140x60 px)",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, JPG)",
      },
      {
        id: "sign-wide",
        label: "HD Signature (350x150 px)",
        width: 350,
        height: 150,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (10 - 20 KB, Black Ink)",
      },
      {
        id: "sign-50kb",
        label: "Signature Under 50 KB",
        width: 400,
        height: 160,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Clear Scan (10 - 50 KB, White Paper)",
      },
    ],
  },

  // 33. Studio / Exam Passport & Stamp Size Photo
  {
    id: "passport-photo-maker",
    title: "Studio Passport & Stamp Photo (3.5x4.5 cm)",
    category: "Quick KB Tools",
    slug: "passport-size-photo-resizer",
    subDocs: [
      {
        id: "passport-35x45",
        label: "Exam / Studio Passport Size (3.5 x 4.5 cm)",
        width: 413,
        height: 531,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "35 x 45 mm at 300 DPI (20 - 200 KB)",
      },
      {
        id: "passport-2x2",
        label: "2 x 2 Inch Square (Use #10 for Indian Passport)",
        width: 600,
        height: 600,
        maxKB: 240,
        minKB: 20,
        dimensionsLabel: "2 x 2 inch (600 x 600 px, 300 DPI)",
      },
      {
        id: "stamp-size",
        label: "Stamp Size Photo (2.0 x 2.5 cm)",
        width: 236,
        height: 295,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "2.0 x 2.5 cm (10 - 50 KB)",
      },
    ],
  },

  // 34. NEET UG Postcard Size Photo (4x6 inch)
  {
    id: "neet-postcard-photo",
    title: "NEET UG Postcard Size Photo (4x6 inch)",
    category: "Entrance",
    slug: "neet-postcard-size-photo-resizer",
    subDocs: [
      {
        id: "postcard-4x6",
        label: "Postcard Size Photo (4 x 6 inch)",
        width: 800,
        height: 1200,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "4 x 6 inch (10 - 200 KB, White BG)",
      },
    ],
  },

  // --- B. MISSING STATE PSC, POLICE & SUBORDINATE BOARDS ---

  // 35. UPPSC (PCS / RO-ARO / OTR)
  {
    id: "uppsc-up-otr",
    title: "UPPSC (PCS / RO-ARO / OTR)",
    category: "State PSC",
    slug: "uppsc-pcs-otr-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "OTR Photograph",
        width: 394,
        height: 472,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "5 x 6 cm (~394x472 px, Max 50 KB)",
      },
      {
        id: "sign",
        label: "OTR Signature",
        width: 472,
        height: 236,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "6 x 3 cm (~472x236 px, Max 30 KB)",
      },
    ],
  },

  // 36. UPSSSC (PET / Lekhpal / VDO / Junior Assistant)
  {
    id: "upsssc-pet",
    title: "UPSSSC (PET / Lekhpal / VDO)",
    category: "State PSC",
    slug: "upsssc-pet-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (OTR)",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "3.5 x 4.5 cm (50 - 100 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (Full Running Hand)",
        width: 350,
        height: 150,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 1.5 cm (20 - 50 KB, JPG)",
      },
    ],
  },

  // 37. Gujarat OJAS (GPSC / GSSSB / Gujarat Police)
  {
    id: "gujarat-ojas-gpsc",
    title: "Gujarat OJAS (GPSC / GSSSB / Police)",
    category: "State PSC",
    slug: "gujarat-ojas-gpsc-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Strict 10-15 KB)",
        width: 213,
        height: 295,
        maxKB: 15,
        minKB: 10,
        dimensionsLabel: "3.6 x 5.0 cm (10 - 15 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature (Strict 10-15 KB)",
        width: 443,
        height: 148,
        maxKB: 15,
        minKB: 10,
        dimensionsLabel: "7.5 x 2.5 cm (10 - 15 KB, Black/Blue Ink)",
      },
    ],
  },

  // 38. Kerala PSC (Thulasi OTR Portal)
  {
    id: "kerala-psc-thulasi",
    title: "Kerala PSC (Thulasi Portal)",
    category: "State PSC",
    slug: "kerala-psc-thulasi-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Profile Photo (Name & Date at Bottom)",
        width: 150,
        height: 200,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "150 x 200 px (Max 30 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 150,
        height: 100,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "150 x 100 px (Max 30 KB, JPG)",
      },
    ],
  },

  // 39. Haryana HSSC CET & HPSC
  {
    id: "hssc-cet-haryana",
    title: "Haryana HSSC CET & HPSC",
    category: "State PSC",
    slug: "hssc-cet-haryana-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 138,
        height: 177,
        maxKB: 40,
        minKB: 20,
        dimensionsLabel: "138 x 177 px (20 - 40 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 138,
        height: 59,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "138 x 59 px (10 - 30 KB, Black/Blue Ink)",
      },
    ],
  },

  // 40. Punjab PPSC / PSSSB & Police
  {
    id: "punjab-ppsc-psssb",
    title: "Punjab PPSC & PSSSB",
    category: "State PSC",
    slug: "punjab-ppsc-psssb-photo-resizer",
    subDocs: [
      {
        id: "photo-ppsc",
        label: "Passport Photo (PPSC)",
        width: 140,
        height: 177,
        maxKB: 40,
        minKB: 10,
        dimensionsLabel: "140 x 177 px (10 - 40 KB, JPG)",
      },
      {
        id: "sign-ppsc",
        label: "Signature (PPSC)",
        width: 140,
        height: 80,
        maxKB: 40,
        minKB: 10,
        dimensionsLabel: "140 x 80 px (10 - 40 KB, JPG)",
      },
      {
        id: "photo-psssb",
        label: "Passport Photo (PSSSB)",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB, JPG)",
      },
    ],
  },

  // 41. Odisha OPSC / OSSC / OSSSC
  {
    id: "odisha-osssc-opsc",
    title: "Odisha OPSC / OSSC / OSSSC",
    category: "State PSC",
    slug: "odisha-osssc-opsc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 240,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "200 x 240 px (20 - 100 KB, Light BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 50 KB, Black/Blue Ink)",
      },
    ],
  },

  // 42. Assam ADRE / APSC / SLPRB Police
  {
    id: "assam-slprb-apsc-adre",
    title: "Assam ADRE / APSC / SLPRB Police",
    category: "State PSC",
    slug: "assam-adre-apsc-slprb-photo-resizer",
    subDocs: [
      {
        id: "adre-photo",
        label: "ADRE Grade 3 & 4 Photo",
        width: 210,
        height: 310,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "210 x 310 px (10 - 100 KB, JPG)",
      },
      {
        id: "adre-sign",
        label: "ADRE Signature",
        width: 210,
        height: 110,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "210 x 110 px (10 - 100 KB, JPG)",
      },
      {
        id: "apsc-photo",
        label: "APSC / SLPRB Photo",
        width: 413,
        height: 531,
        maxKB: 150,
        minKB: 20,
        dimensionsLabel: "413 x 531 px (3.5 x 4.5 cm, Max 150 KB)",
      },
      {
        id: "apsc-sign",
        label: "APSC / SLPRB Signature",
        width: 413,
        height: 155,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "413 x 155 px (Max 100 KB, JPG)",
      },
    ],
  },

  // 43. Karnataka KPSC & KEA
  {
    id: "karnataka-kpsc-kea",
    title: "Karnataka KPSC (KAS / FDA / SDA)",
    category: "State PSC",
    slug: "karnataka-kpsc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, Black Ink)",
      },
    ],
  },

  // 44. Andhra Pradesh APPSC & Telangana TGPSC (OTPR)
  {
    id: "appsc-tspsc-otpr",
    title: "APPSC & TGPSC (Andhra / Telangana)",
    category: "State PSC",
    slug: "appsc-tspsc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "OTPR Passport Photo",
        width: 276,
        height: 354,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (276x354 px, Max 50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 276,
        height: 118,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (276x118 px, Max 30 KB)",
      },
    ],
  },

  // 45. Jharkhand JPSC & JSSC
  {
    id: "jharkhand-jpsc-jssc",
    title: "Jharkhand JPSC & JSSC",
    category: "State PSC",
    slug: "jharkhand-jpsc-jssc-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 275,
        height: 354,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "275 x 354 px (20 - 50 KB, Light BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 275,
        height: 118,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "275 x 118 px (10 - 20 KB, Running Hand)",
      },
    ],
  },

  // 46. Chhattisgarh CGPSC & CG Vyapam
  {
    id: "chhattisgarh-cgpsc-vyapam",
    title: "Chhattisgarh CGPSC & CG Vyapam",
    category: "State PSC",
    slug: "cgpsc-cg-vyapam-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Vyapam / General)",
        width: 275,
        height: 354,
        maxKB: 100,
        minKB: 30,
        dimensionsLabel: "275 x 354 px (30 - 100 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (CGPSC / Vyapam)",
        width: 275,
        height: 118,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "275 x 118 px (20 - 50 KB, Black Ink)",
      },
    ],
  },

  // 47. MPPSC (Madhya Pradesh State Service)
  {
    id: "mppsc-madhya-pradesh",
    title: "MPPSC (State Service / Forest)",
    category: "State PSC",
    slug: "mppsc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 275,
        height: 354,
        maxKB: 200,
        minKB: 25,
        dimensionsLabel: "275 x 354 px (25 - 200 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 275,
        height: 118,
        maxKB: 200,
        minKB: 25,
        dimensionsLabel: "275 x 118 px (25 - 200 KB, JPG)",
      },
    ],
  },

  // 48. Himachal Pradesh HPPSC / HPRCA
  {
    id: "himachal-hppsc-hpsssb",
    title: "Himachal Pradesh HPPSC",
    category: "State PSC",
    slug: "hppsc-himachal-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 110,
        height: 140,
        maxKB: 40,
        minKB: 10,
        dimensionsLabel: "110 x 140 px (10 - 40 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 110,
        height: 140,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "110 x 140 px (10 - 30 KB, JPG)",
      },
    ],
  },

  // 49. J&K JKSSB & JKPSC
  {
    id: "jkssb-jkpsc-jammu-kashmir",
    title: "J&K JKSSB & JKPSC",
    category: "State PSC",
    slug: "jkssb-jkpsc-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 180,
        height: 225,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (180x225 px, 20-50 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 180,
        height: 100,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (180x100 px, 10-20 KB)",
      },
    ],
  },

  // 50. Bihar BSSC (Inter Level / CGL)
  {
    id: "bssc-bihar-inter-cgl",
    title: "Bihar BSSC (Inter Level / CGL)",
    category: "Staff Selection",
    slug: "bssc-inter-level-cgl-signature-resizer",
    subDocs: [
      {
        id: "sign-eng",
        label: "Signature (English)",
        width: 276,
        height: 118,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Running English Script (JPG)",
      },
      {
        id: "sign-hindi",
        label: "Signature (Hindi)",
        width: 276,
        height: 118,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Hindi Devnagari Script (JPG)",
      },
      {
        id: "photo-backup",
        label: "Passport Photo (General Reference)",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB, White BG)",
      },
    ],
  },

  // --- C. DEFENCE, BANKING, INSURANCE, EPFO & PSU ---

  // 51. AFCAT (Indian Air Force)
  {
    id: "afcat-iaf",
    title: "AFCAT (Indian Air Force)",
    category: "Defence",
    slug: "afcat-photo-signature-thumb-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (100 - 200 KB)",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 100,
        dimensionsLabel: "Light BG (Strict 100 - 200 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (80 - 150 KB)",
        width: 350,
        height: 150,
        maxKB: 150,
        minKB: 80,
        dimensionsLabel: "Black Ink (Strict 80 - 150 KB, JPG)",
      },
      {
        id: "thumb",
        label: "Thumb Impression (50 - 100 KB)",
        width: 240,
        height: 240,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "Men: Left / Women: Right (50 - 100 KB)",
      },
    ],
  },

  // 52. RBI Grade B / Assistant & NABARD
  {
    id: "rbi-grade-b-nabard",
    title: "RBI Grade B / Assistant & NABARD",
    category: "Banking",
    slug: "rbi-grade-b-nabard-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, Light BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, Black Ink)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "240 x 240 px (20 - 50 KB)",
      },
      {
        id: "hand-decl",
        label: "Handwritten Declaration",
        width: 800,
        height: 400,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "800 x 400 px (50 - 100 KB, Black Ink)",
      },
    ],
  },

  // 53. LIC (AAO / ADO / Assistant) & NIACL AO
  {
    id: "lic-niacl-insurance",
    title: "Insurance (LIC AAO / ADO & NIACL AO)",
    category: "Banking",
    slug: "lic-niacl-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, Black Ink)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "240 x 240 px (20 - 50 KB)",
      },
      {
        id: "hand-decl",
        label: "Handwritten Declaration",
        width: 800,
        height: 400,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "800 x 400 px (50 - 100 KB)",
      },
    ],
  },

  // 54. EPFO SSA / ESIC / FCI
  {
    id: "epfo-esic-fci",
    title: "EPFO SSA / ESIC / FCI",
    category: "Central Govt",
    slug: "epfo-esic-fci-photo-signature-resizer",
    subDocs: [
      {
        id: "epfo-photo",
        label: "EPFO SSA Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 200 KB, JPG)",
      },
      {
        id: "epfo-sign",
        label: "EPFO SSA Signature",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (4 - 30 KB, JPG)",
      },
      {
        id: "fci-photo",
        label: "FCI / ESIC Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, JPG)",
      },
      {
        id: "fci-sign",
        label: "FCI / ESIC Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, JPG)",
      },
    ],
  },

  // 55. CAPF / CRPF / BSF / CISF / ITBP
  {
    id: "capf-crpf-bsf-cisf",
    title: "Paramilitary (CAPF / CRPF / BSF / CISF)",
    category: "Defence",
    slug: "crpf-capf-bsf-cisf-photo-resizer",
    subDocs: [
      {
        id: "crpf-photo",
        label: "CRPF / Force Photo",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "3.5 x 4.5 cm (50 - 100 KB, JPG)",
      },
      {
        id: "crpf-sign",
        label: "CRPF / Force Signature",
        width: 350,
        height: 150,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 1.5 cm (20 - 50 KB, JPG)",
      },
      {
        id: "capf-square",
        label: "UPSC CAPF AC Square Photo",
        width: 350,
        height: 350,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "350 x 350 px Square (20 - 200 KB)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "240 x 240 px (20 - 50 KB, JPG)",
      },
    ],
  },

  // 56. PSU / Tech (ISRO / DRDO / BARC / IOCL / AAI)
  {
    id: "psu-isro-drdo-barc-iocl",
    title: "ISRO / DRDO / BARC / IOCL / AAI",
    category: "Central Govt",
    slug: "isro-drdo-barc-iocl-aai-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, Black Ink)",
      },
    ],
  },

  // --- D. NATIONAL ENTRANCE: MBA, LAW, MEDICAL PG, ENGG, DESIGN, CA ---

  // 57. CAT (IIM MBA Entrance)
  {
    id: "cat-mba-iim",
    title: "CAT (IIM MBA Entrance)",
    category: "Entrance",
    slug: "cat-mba-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Max 80 KB)",
        width: 1200,
        height: 1200,
        maxKB: 80,
        minKB: 15,
        dimensionsLabel: "1200 x 1200 px / 30x45 mm (Max 80 KB)",
      },
      {
        id: "sign",
        label: "Signature (Max 80 KB)",
        width: 472,
        height: 206,
        maxKB: 80,
        minKB: 10,
        dimensionsLabel: "80 x 35 mm (~150 DPI, Max 80 KB)",
      },
    ],
  },

  // 58. MBA Exams (XAT / SNAP / NMAT / CMAT / MAT)
  {
    id: "mba-xat-snap-cmat-nmat",
    title: "MBA (XAT / SNAP / NMAT / CMAT / MAT)",
    category: "Entrance",
    slug: "xat-snap-nmat-cmat-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 240,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "200 x 240 px (10 - 100 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 50 KB, JPG)",
      },
    ],
  },

  // 59. CLAT & AIBE (Law Entrance / Bar Exam)
  {
    id: "clat-aibe-law",
    title: "CLAT & AIBE (Law / Bar Exam)",
    category: "Entrance",
    slug: "clat-aibe-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, Max 500 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, Max 100 KB)",
      },
    ],
  },

  // 60. NEET PG / FMGE / INI-CET (NBEMS)
  {
    id: "neet-pg-fmge-nbems",
    title: "NEET PG / FMGE (NBEMS)",
    category: "Entrance",
    slug: "neet-pg-fmge-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Under 80 KB)",
        width: 200,
        height: 230,
        maxKB: 80,
        minKB: 15,
        dimensionsLabel: "White BG, 70-80% Face (Max 80 KB)",
      },
      {
        id: "sign",
        label: "Signature (Under 80 KB)",
        width: 140,
        height: 60,
        maxKB: 80,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm Box (Max 80 KB, JPG)",
      },
      {
        id: "thumb",
        label: "Thumb Impression (Under 80 KB)",
        width: 350,
        height: 150,
        maxKB: 80,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm Box (Max 80 KB, JPG)",
      },
    ],
  },

  // 61. MHT-CET (Maharashtra Engineering / Pharmacy)
  {
    id: "mht-cet-maharashtra",
    title: "MHT-CET (Maharashtra CET Cell)",
    category: "Entrance",
    slug: "mht-cet-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 15,
        dimensionsLabel: "350x450 to 1000x1200 px (Min 15 KB)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 280,
        height: 120,
        maxKB: 50,
        minKB: 5,
        dimensionsLabel: "140x60 to 560x240 px (Min 5 KB)",
      },
    ],
  },

  // 62. State Engineering (WBJEE / KCET / KEAM / EAPCET)
  {
    id: "wbjee-kcet-keam-eapcet",
    title: "WBJEE / KCET / KEAM / EAPCET",
    category: "Entrance",
    slug: "wbjee-kcet-keam-eapcet-photo-resizer",
    subDocs: [
      {
        id: "wbjee-photo",
        label: "WBJEE Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 200 KB, JPG)",
      },
      {
        id: "wbjee-sign",
        label: "WBJEE Signature",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (4 - 30 KB, JPG)",
      },
      {
        id: "keam-photo",
        label: "KEAM Photo (150x200 px)",
        width: 150,
        height: 200,
        maxKB: 100,
        minKB: 1,
        dimensionsLabel: "150 x 200 px (1 - 100 KB, JPG)",
      },
      {
        id: "keam-sign",
        label: "KEAM Signature (150x100 px)",
        width: 150,
        height: 100,
        maxKB: 100,
        minKB: 1,
        dimensionsLabel: "150 x 100 px (1 - 100 KB, JPG)",
      },
      {
        id: "kcet-eapcet-photo",
        label: "KCET / AP & TG EAPCET Photo",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (Max 50 KB, JPG)",
      },
      {
        id: "eapcet-sign",
        label: "KCET / EAPCET Signature",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 5,
        dimensionsLabel: "Under 30 KB (JPG, Black/Blue Ink)",
      },
    ],
  },

  // 63. BITSAT / COMEDK / NATA / GUJCET
  {
    id: "bitsat-comedk-nata-gujcet",
    title: "BITSAT / COMEDK / NATA / GUJCET",
    category: "Entrance",
    slug: "bitsat-comedk-nata-gujcet-photo-resizer",
    subDocs: [
      {
        id: "bitsat-photo",
        label: "BITSAT Photo",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "50 - 100 KB (JPG)",
      },
      {
        id: "nata-photo",
        label: "NATA / COMEDK Photo",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 4,
        dimensionsLabel: "4 - 100 KB (JPG)",
      },
      {
        id: "gujcet-photo",
        label: "GUJCET Photo / Sign (120x120)",
        width: 120,
        height: 120,
        maxKB: 50,
        minKB: 5,
        dimensionsLabel: "120 x 120 px (5 - 50 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (NATA / BITSAT)",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "10 - 30 KB (JPG)",
      },
    ],
  },

  // 64. Design (NIFT / NID / UCEED / CEED)
  {
    id: "nift-nid-uceed-ceed",
    title: "Design (NIFT / NID / UCEED / CEED)",
    category: "Entrance",
    slug: "nift-nid-uceed-ceed-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 276,
        height: 354,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 200 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 276,
        height: 118,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "10 - 30 KB (Running Hand, JPG)",
      },
    ],
  },

  // 65. ICAI CA & ICSI CS
  {
    id: "icai-ca-icsi-cs",
    title: "ICAI CA & ICSI CS Exams",
    category: "Professional",
    slug: "icai-ca-icsi-cs-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (SSP Portal)",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 350,
        height: 150,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (10 - 20 KB, Black Ink)",
      },
    ],
  },

  // --- E. ADMISSIONS, SCHOLARSHIPS, GOVT PORTALS & GLOBAL VISAS ---

  // 66. IGNOU Admission & Re-Registration
  {
    id: "ignou-admission",
    title: "IGNOU Admission & Exam Form",
    category: "Education",
    slug: "ignou-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Under 100 KB)",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "Passport Size, White BG (Max 100 KB)",
      },
      {
        id: "photo-square",
        label: "Square Photo (100x100 px)",
        width: 100,
        height: 100,
        maxKB: 100,
        minKB: 5,
        dimensionsLabel: "100 x 100 px (Max 100 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (Under 100 KB)",
        width: 350,
        height: 150,
        maxKB: 100,
        minKB: 5,
        dimensionsLabel: "Clear Scan (Max 100 KB, JPG)",
      },
    ],
  },

  // 67. Scholarships (NSP / UP Scholarship / PMSS)
  {
    id: "nsp-up-scholarship",
    title: "NSP & UP Scholarship Portal",
    category: "Education",
    slug: "nsp-up-scholarship-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Student Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "200 x 230 px (10 - 50 KB, White BG)",
      },
      {
        id: "sign",
        label: "Student Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "140 x 60 px (5 - 20 KB, JPG)",
      },
    ],
  },

  // 68. NPTEL / SWAYAM Certification
  {
    id: "nptel-swayam",
    title: "NPTEL / SWAYAM Exam Form",
    category: "Education",
    slug: "nptel-swayam-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 200 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 300,
        height: 120,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "300 x 120 px (4 - 30 KB, JPG)",
      },
    ],
  },

  // 69. OCI Card Registration (India)
  {
    id: "oci-card-india",
    title: "OCI Card Registration (India)",
    category: "Identity",
    slug: "oci-card-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "OCI Square Photo (2x2 inch)",
        width: 600,
        height: 600,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "200x200 to 900x900 px (Max 200 KB)",
      },
      {
        id: "sign",
        label: "OCI Signature",
        width: 600,
        height: 200,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3:1 Horizontal Ratio (Max 200 KB)",
      },
    ],
  },

  // 70. UK Digital Visa / ETA
  {
    id: "uk-visa-digital",
    title: "UK Digital Visa / ETA Photo",
    category: "Identity",
    slug: "uk-visa-photo-resizer",
    subDocs: [
      {
        id: "uk-photo",
        label: "UK Visa Portrait Photo",
        width: 600,
        height: 750,
        maxKB: 6000,
        minKB: 50,
        dimensionsLabel: "Min 600 x 750 px (50 KB - 6 MB, JPG)",
      },
    ],
  },

  // 71. Canada / China / UAE Visa Photo
  {
    id: "canada-china-uae-visa",
    title: "Canada / China / UAE Visa Photo",
    category: "Identity",
    slug: "canada-china-uae-visa-photo-resizer",
    subDocs: [
      {
        id: "canada-visa",
        label: "Canada Visa (35 x 45 mm)",
        width: 413,
        height: 531,
        maxKB: 240,
        minKB: 30,
        dimensionsLabel: "35 x 45 mm (White BG, Chin-Crown 31-36 mm)",
      },
      {
        id: "china-visa",
        label: "China Visa (33 x 48 mm)",
        width: 354,
        height: 472,
        maxKB: 120,
        minKB: 40,
        dimensionsLabel: "354 x 472 px (40 - 120 KB, JPG)",
      },
      {
        id: "uae-visa",
        label: "UAE / Dubai Visa Photo",
        width: 900,
        height: 1200,
        maxKB: 3000,
        minKB: 500,
        dimensionsLabel: "900 x 1200 px (3:4 Portrait, 500 KB - 3 MB)",
      },
    ],
  },

  // 72. EPFO / Ration Card / e-Shram / Citizen Portals
  {
    id: "epfo-uan-ration-eshram",
    title: "Ration Card / e-Shram / Govt Portals",
    category: "Identity",
    slug: "ration-card-eshram-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Applicant Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "200 x 230 px (10 - 50 KB, White BG)",
      },
      {
        id: "sign",
        label: "Applicant Signature / Thumb",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "140 x 60 px (5 - 20 KB, JPG)",
      },
    ],
  },

  // ==================== NEW PRESETS (73–112) ====================

  // --- F. EXTRA HIGH-VOLUME KB, PIXEL & DOCUMENT UTILITY TOOLS ---

  // 73. Resize Photo to 10 KB / 15 KB
  {
    id: "resize-photo-10kb-15kb",
    title: "Resize Photo to 10 KB / 15 KB",
    category: "Quick KB Tools",
    slug: "resize-photo-to-10kb",
    subDocs: [
      {
        id: "photo-10kb",
        label: "Ultra-Compact Photo (Under 10 KB)",
        width: 150,
        height: 180,
        maxKB: 10,
        minKB: 4,
        dimensionsLabel: "150 x 180 px (4 - 10 KB, JPG)",
      },
      {
        id: "photo-15kb",
        label: "Photo Under 15 KB (OJAS / Strict Portals)",
        width: 200,
        height: 230,
        maxKB: 15,
        minKB: 8,
        dimensionsLabel: "200 x 230 px (8 - 15 KB, JPG)",
      },
    ],
  },

  // 74. Resize Photo to 30 KB / 40 KB
  {
    id: "resize-photo-30kb-40kb",
    title: "Resize Photo to 30 KB / 40 KB",
    category: "Quick KB Tools",
    slug: "resize-photo-to-30kb-40kb",
    subDocs: [
      {
        id: "photo-30kb",
        label: "Photo Under 30 KB",
        width: 250,
        height: 320,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "Passport Ratio (10 - 30 KB, JPG)",
      },
      {
        id: "photo-40kb",
        label: "Photo Under 40 KB (CBSE / HSSC / PPSC)",
        width: 300,
        height: 380,
        maxKB: 40,
        minKB: 15,
        dimensionsLabel: "Passport Ratio (15 - 40 KB, JPG)",
      },
    ],
  },

  // 75. Compress Photo / Document to 200 KB & 500 KB
  {
    id: "compress-image-200kb-500kb",
    title: "Compress Image to 200 KB / 500 KB",
    category: "Quick KB Tools",
    slug: "compress-image-to-200kb-500kb",
    subDocs: [
      {
        id: "img-200kb",
        label: "Photo / Doc Under 200 KB",
        width: 1000,
        height: 1200,
        maxKB: 200,
        minKB: 50,
        dimensionsLabel: "HD Scan / Photo (50 - 200 KB, JPG)",
      },
      {
        id: "img-500kb",
        label: "High-Res Document Under 500 KB",
        width: 1400,
        height: 1800,
        maxKB: 500,
        minKB: 100,
        dimensionsLabel: "A4 / Full Certificate Scan (100 - 500 KB)",
      },
    ],
  },

  // 76. Exact Pixel Resizer (Most Searched Form Pixels)
  {
    id: "exact-pixel-resizer",
    title: "Exact Pixel Resizer (200x230, 140x60, 600x600)",
    category: "Quick KB Tools",
    slug: "exact-pixel-photo-signature-resizer",
    subDocs: [
      {
        id: "px-200x230",
        label: "200 x 230 px (Standard Form Photo)",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "Exact 200 x 230 px (20 - 50 KB)",
      },
      {
        id: "px-140x60",
        label: "140 x 60 px (Standard Form Signature)",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "Exact 140 x 60 px (10 - 20 KB)",
      },
      {
        id: "px-100x120",
        label: "100 x 120 px (Compact Portal Photo)",
        width: 100,
        height: 120,
        maxKB: 50,
        minKB: 8,
        dimensionsLabel: "Exact 100 x 120 px (8 - 50 KB)",
      },
      {
        id: "px-600x600",
        label: "600 x 600 px (Square Visa / Profile)",
        width: 600,
        height: 600,
        maxKB: 240,
        minKB: 20,
        dimensionsLabel: "Exact 600 x 600 px (20 - 240 KB)",
      },
    ],
  },

  // 77. Marksheet, Caste, EWS & Income Certificate Resizer
  {
    id: "marksheet-certificate-resizer",
    title: "Marksheet & Caste / EWS / Income Certificate",
    category: "Identity",
    slug: "marksheet-certificate-image-resizer",
    subDocs: [
      {
        id: "cert-100kb",
        label: "Certificate Under 100 KB (A4 Portrait)",
        width: 800,
        height: 1130,
        maxKB: 100,
        minKB: 30,
        dimensionsLabel: "A4 Portrait Scan (30 - 100 KB, JPG)",
      },
      {
        id: "cert-200kb",
        label: "10th / 12th Marksheet Under 200 KB",
        width: 1000,
        height: 1414,
        maxKB: 200,
        minKB: 50,
        dimensionsLabel: "Clear A4 Marksheet (50 - 200 KB, JPG)",
      },
      {
        id: "cert-300kb",
        label: "Degree / Category Certificate Under 300 KB",
        width: 1200,
        height: 1697,
        maxKB: 300,
        minKB: 50,
        dimensionsLabel: "High Clarity A4 Scan (50 - 300 KB, JPG)",
      },
    ],
  },

  // 78. Thumb Impression & Handwritten Declaration Utility
  {
    id: "thumb-declaration-utility",
    title: "Thumb Impression & Handwritten Declaration",
    category: "Quick KB Tools",
    slug: "thumb-impression-declaration-resizer",
    subDocs: [
      {
        id: "thumb-square",
        label: "Left / Right Thumb Impression (240x240)",
        width: 240,
        height: 240,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "240 x 240 px (10 - 50 KB, Blue/Black Ink)",
      },
      {
        id: "declaration-800x400",
        label: "Handwritten Declaration (800x400)",
        width: 800,
        height: 400,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "800 x 400 px (50 - 100 KB, Black Ink)",
      },
    ],
  },

  // --- G. MEDICAL, NURSING, PHARMACY & HEALTHCARE ---

  // 79. AIIMS NORCET / AIIMS B.Sc Nursing & INI-CET
  {
    id: "aiims-norcet-nursing",
    title: "AIIMS NORCET / B.Sc Nursing & INI-CET",
    category: "Medical & Nursing",
    slug: "aiims-norcet-nursing-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (50 - 100 KB)",
        width: 276,
        height: 354,
        maxKB: 100,
        minKB: 50,
        dimensionsLabel: "3.5 x 4.5 cm (200 DPI, 50 - 100 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature (6 x 3 cm)",
        width: 472,
        height: 236,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "6 x 3 cm (200 DPI, 10 - 50 KB, White Paper)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression (4 x 3 cm)",
        width: 315,
        height: 236,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "4 x 3 cm (200 DPI, 10 - 50 KB, Blue/Black Ink)",
      },
    ],
  },

  // 80. GPAT / NIPER JEE & Pharmacy Council
  {
    id: "gpat-niper-pharmacy",
    title: "GPAT / NIPER JEE & Pharmacy Exams",
    category: "Medical & Nursing",
    slug: "gpat-niper-pharmacy-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 80,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 80 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 350,
        height: 150,
        maxKB: 80,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (10 - 80 KB, Black Ink)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 350,
        height: 150,
        maxKB: 80,
        minKB: 10,
        dimensionsLabel: "Clear Thumb Scan (10 - 80 KB, JPG)",
      },
    ],
  },

  // 81. State NHM / CHO / Staff Nurse & ESIC Nursing
  {
    id: "nhm-cho-staff-nurse",
    title: "State NHM / CHO & Staff Nurse Recruitment",
    category: "Medical & Nursing",
    slug: "nhm-cho-staff-nurse-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, Light BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, Black Ink)",
      },
    ],
  },

  // --- H. SCHOOL ADMISSIONS, BOARDS & JUNIOR ENTRANCES ---

  // 82. Jawahar Navodaya Vidyalaya (JNVST Class 6 & 9)
  {
    id: "navodaya-jnvst",
    title: "Navodaya Vidyalaya (JNVST Class 6 & 9)",
    category: "School & Board",
    slug: "navodaya-jnvst-photo-signature-resizer",
    subDocs: [
      {
        id: "student-photo",
        label: "Student Passport Photo",
        width: 200,
        height: 230,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "Passport Size (10 - 100 KB, JPG)",
      },
      {
        id: "student-sign",
        label: "Student Signature",
        width: 140,
        height: 60,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "Running Hand (10 - 100 KB, JPG)",
      },
      {
        id: "parent-sign",
        label: "Parent / Guardian Signature",
        width: 140,
        height: 60,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "Parent Sign on White Paper (10 - 100 KB)",
      },
    ],
  },

  // 83. Sainik School (AISSEE) & Rashtriya Military School (RMS)
  {
    id: "sainik-school-aissee-rms",
    title: "Sainik School (AISSEE) & RMS CET",
    category: "School & Board",
    slug: "sainik-school-aissee-rms-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Student Passport Photo",
        width: 413,
        height: 531,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 200 KB, White BG)",
      },
      {
        id: "sign",
        label: "Student Signature",
        width: 350,
        height: 150,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Black Ink on White Paper (10 - 50 KB)",
      },
      {
        id: "thumb",
        label: "Left-Hand Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Blue Ink on White Paper (10 - 50 KB)",
      },
    ],
  },

  // 84. CBSE Private Candidate (Class 10 & 12)
  {
    id: "cbse-private-candidate",
    title: "CBSE Private Candidate (Class 10 / 12)",
    category: "School & Board",
    slug: "cbse-private-candidate-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Strict Max 40 KB)",
        width: 200,
        height: 230,
        maxKB: 40,
        minKB: 10,
        dimensionsLabel: "Recent Colour Photo (Max 40 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (Strict Max 40 KB)",
        width: 140,
        height: 60,
        maxKB: 40,
        minKB: 5,
        dimensionsLabel: "Black Ink Signature (Max 40 KB, JPG)",
      },
    ],
  },

  // 85. NIOS Open Schooling Admission
  {
    id: "nios-open-school",
    title: "NIOS Admission (Class 10 & 12)",
    category: "School & Board",
    slug: "nios-admission-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Under 1 MB)",
        width: 350,
        height: 450,
        maxKB: 500,
        minKB: 20,
        dimensionsLabel: "Passport Size Colour (Under 1 MB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (Under 1 MB)",
        width: 350,
        height: 150,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "Black Ink on White Paper (JPG)",
      },
      {
        id: "id-proof",
        label: "Identity Proof Scan (Under 1 MB)",
        width: 1000,
        height: 650,
        maxKB: 500,
        minKB: 50,
        dimensionsLabel: "ID Card / Proof Scan (Under 1 MB, JPG)",
      },
    ],
  },

  // --- I. STATE POLICE, HIGH COURTS & JUDICIARY ---

  // 86. Maharashtra Police Bharti & Talathi
  {
    id: "maharashtra-police-bharti",
    title: "Maharashtra Police Bharti & Talathi",
    category: "State Police",
    slug: "maharashtra-police-bharti-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Strict 5 - 20 KB)",
        width: 160,
        height: 200,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "160 x 200 px (5 - 20 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature (Strict 5 - 20 KB)",
        width: 256,
        height: 64,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "256 x 64 px (5 - 20 KB, Black/Blue Ink)",
      },
    ],
  },

  // 87. High Court & Supreme Court Recruitment (Allahabad / Patna / Delhi / JCA)
  {
    id: "high-court-supreme-court",
    title: "High Court & Supreme Court (JCA / Clerk / Group C-D)",
    category: "Judiciary & Courts",
    slug: "high-court-supreme-court-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 100 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (4 - 30 KB, Black Ink)",
      },
      {
        id: "thumb",
        label: "Left Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "240 x 240 px (10 - 50 KB, JPG)",
      },
    ],
  },

  // 88. State Judiciary (PCS-J / Civil Judge / APO)
  {
    id: "state-judiciary-pcsj",
    title: "Judiciary Exams (PCS-J / Civil Judge / APO)",
    category: "Judiciary & Courts",
    slug: "judiciary-pcsj-civil-judge-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 275,
        height: 354,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 50 KB, Light BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 275,
        height: 118,
        maxKB: 30,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (10 - 30 KB, Black Ink)",
      },
    ],
  },

  // --- J. B.ED, STATE TET, AGRICULTURE, MCA & UG ENTRANCES ---

  // 89. UP B.Ed JEE / Bihar B.Ed CET / PTET
  {
    id: "up-bihar-bed-jee",
    title: "UP B.Ed JEE / Bihar B.Ed / PTET",
    category: "Teaching",
    slug: "up-bihar-bed-jee-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (Max 50 KB)",
        width: 350,
        height: 450,
        maxKB: 50,
        minKB: 15,
        dimensionsLabel: "3.5 x 4.5 cm (Max 50 KB, JPG)",
      },
      {
        id: "sign",
        label: "Signature (Max 50 KB)",
        width: 350,
        height: 150,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Dark Ink on White Paper (Max 50 KB)",
      },
      {
        id: "index-fingers",
        label: "Both Index Finger Impressions (UP B.Ed)",
        width: 400,
        height: 300,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Left & Right Index Fingers (Max 50 KB)",
      },
    ],
  },

  // 90. State TET (UPTET / REET / Bihar STET / HTET / MAHA TET)
  {
    id: "state-tet-reet-uptet-stet",
    title: "State TET (UPTET / REET / Bihar STET / HTET)",
    category: "Teaching",
    slug: "state-tet-reet-uptet-stet-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (20 - 50 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 20 KB, Black Ink)",
      },
    ],
  },

  // 91. ICAR AIEEA (Agriculture / B.Sc Ag / Veterinary)
  {
    id: "icar-aieea-agriculture",
    title: "ICAR AIEEA (Agriculture & Veterinary)",
    category: "Entrance",
    slug: "icar-aieea-agriculture-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 10,
        dimensionsLabel: "3.5 x 4.5 cm (10 - 200 KB, 80% Face)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 350,
        height: 150,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "3.5 x 1.5 cm (4 - 30 KB, Black Ink)",
      },
      {
        id: "thumb",
        label: "Thumb Impression",
        width: 240,
        height: 240,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "Clear Thumb Print (4 - 30 KB, JPG)",
      },
    ],
  },

  // 92. NIMCET (NIT MCA) / IPMAT (IIM) & University Forms
  {
    id: "nimcet-ipmat-university",
    title: "NIMCET (MCA) / IPMAT (IIM) & University Forms",
    category: "Entrance",
    slug: "nimcet-ipmat-university-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "3.5 x 4.5 cm (20 - 100 KB, White BG)",
      },
      {
        id: "sign",
        label: "Signature",
        width: 300,
        height: 120,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "Clear Running Hand (10 - 50 KB, JPG)",
      },
    ],
  },

  // --- K. AVIATION, MARITIME, IT PLACEMENTS & FINANCE CERTS ---

  // 93. DGCA (Pilot / AME Computer Number & eGCA)
  {
    id: "dgca-egca-pilot",
    title: "DGCA / eGCA (Pilot & AME Computer Number)",
    category: "Aviation & Maritime",
    slug: "dgca-egca-pilot-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Passport Photo (20 - 70 KB)",
        width: 350,
        height: 450,
        maxKB: 70,
        minKB: 20,
        dimensionsLabel: "35 x 45 mm (20 - 70 KB, White BG, 70% Face)",
      },
      {
        id: "sign",
        label: "Signature (10 - 20 KB)",
        width: 354,
        height: 157,
        maxKB: 20,
        minKB: 10,
        dimensionsLabel: "45 x 20 mm (10 - 20 KB, White BG)",
      },
    ],
  },

  // 94. DG Shipping (Seafarer INDOS / CDC / STCW)
  {
    id: "dg-shipping-seafarer",
    title: "DG Shipping (Seafarer INDOS / CDC)",
    category: "Aviation & Maritime",
    slug: "dg-shipping-seafarer-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Square Seafarer Photo (35 x 35 mm)",
        width: 413,
        height: 413,
        maxKB: 500,
        minKB: 20,
        dimensionsLabel: "35 x 35 mm at 300 DPI (Formal Attire, White BG)",
      },
      {
        id: "sign",
        label: "Seafarer Signature",
        width: 413,
        height: 177,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "3.5 x 1.5 cm (Black Ink on White Paper)",
      },
    ],
  },

  // 95. TCS NQT / NextStep & IT Placement Portals
  {
    id: "tcs-nqt-nextstep",
    title: "TCS NQT / NextStep & IT Campus Hiring",
    category: "Corporate & Jobs",
    slug: "tcs-nqt-nextstep-photo-signature-resizer",
    subDocs: [
      {
        id: "photo-tcs",
        label: "TCS NextStep Formal Photo (Under 200 KB)",
        width: 350,
        height: 450,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "Formal Attire, White BG (Max 200 KB, JPG)",
      },
      {
        id: "photo-ion",
        label: "TCS iON Portal Photo (Under 100 KB)",
        width: 200,
        height: 230,
        maxKB: 95,
        minKB: 20,
        dimensionsLabel: "200 x 230 px (Safe Target ~90 KB, JPG)",
      },
      {
        id: "sign-ion",
        label: "TCS iON Signature (Under 20 KB)",
        width: 140,
        height: 60,
        maxKB: 18,
        minKB: 5,
        dimensionsLabel: "140 x 60 px (Safe Target ~15 KB, JPG)",
      },
    ],
  },

  // 96. IIBF (JAIIB / CAIIB / Bank Promotion)
  {
    id: "iibf-jaiib-caiib",
    title: "IIBF (JAIIB / CAIIB / Bank Certification)",
    category: "Professional",
    slug: "iibf-jaiib-caiib-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "IIBF Photo (Exact 100 x 120 px)",
        width: 100,
        height: 120,
        maxKB: 50,
        minKB: 8,
        dimensionsLabel: "Exact 100 x 120 px (8 - 50 KB, White BG)",
      },
      {
        id: "sign",
        label: "IIBF Signature (Exact 140 x 60 px)",
        width: 140,
        height: 60,
        maxKB: 50,
        minKB: 8,
        dimensionsLabel: "Exact 140 x 60 px (8 - 50 KB, Black Ink)",
      },
      {
        id: "photo-id",
        label: "IIBF Photo ID Proof (400 x 420 px)",
        width: 400,
        height: 420,
        maxKB: 300,
        minKB: 8,
        dimensionsLabel: "Exact 400 x 420 px (8 - 300 KB, JPG)",
      },
    ],
  },

  // 97. NISM / IRDAI IC-38 / ICMAI CMA & Finance Exams
  {
    id: "nism-irdai-cma",
    title: "NISM / IRDAI IC-38 & ICMAI CMA Exams",
    category: "Professional",
    slug: "nism-irdai-cma-photo-signature-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Candidate Passport Photo",
        width: 350,
        height: 450,
        maxKB: 100,
        minKB: 15,
        dimensionsLabel: "3.5 x 4.5 cm (15 - 100 KB, White BG)",
      },
      {
        id: "sign",
        label: "Candidate Signature",
        width: 140,
        height: 60,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "140 x 60 px (10 - 50 KB, Black Ink)",
      },
    ],
  },

  // --- L. CSC, E-DISTRICT, TAX, WELFARE & CITIZEN PORTALS ---

  // 98. e-District & CSC Portals (UP e-District / Bihar RTPS / Aaple Sarkar)
  {
    id: "edistrict-rtps-aaple-sarkar",
    title: "e-District / Bihar RTPS & Aaple Sarkar (CSC)",
    category: "Citizen & CSC",
    slug: "edistrict-rtps-aaple-sarkar-photo-resizer",
    subDocs: [
      {
        id: "edistrict-photo",
        label: "UP e-District / Bihar RTPS Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 20,
        dimensionsLabel: "Aay / Jati / Niwas Photo (20 - 50 KB, JPG)",
      },
      {
        id: "edistrict-sign",
        label: "UP e-District / RTPS Signature",
        width: 140,
        height: 60,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "Applicant Signature (5 - 20 KB, JPG)",
      },
      {
        id: "aaple-photo",
        label: "Aaple Sarkar Photo (Maharashtra)",
        width: 160,
        height: 212,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "160 x 212 px (Strict 5 - 20 KB, JPG)",
      },
      {
        id: "aaple-sign",
        label: "Aaple Sarkar Signature (Maharashtra)",
        width: 256,
        height: 64,
        maxKB: 20,
        minKB: 5,
        dimensionsLabel: "256 x 64 px (Strict 5 - 20 KB, JPG)",
      },
    ],
  },

  // 99. GST Registration / MSME Udyam / FSSAI Portal
  {
    id: "gst-msme-fssai-portal",
    title: "GST Registration / MSME Udyam & FSSAI",
    category: "Business & Tax",
    slug: "gst-msme-fssai-photo-signature-resizer",
    subDocs: [
      {
        id: "gst-photo",
        label: "Promoter / Partner Photo (Max 100 KB)",
        width: 200,
        height: 200,
        maxKB: 100,
        minKB: 10,
        dimensionsLabel: "200 x 200 px Square (Max 100 KB, JPEG)",
      },
      {
        id: "gst-sign",
        label: "Authorized Signatory Signature",
        width: 140,
        height: 60,
        maxKB: 30,
        minKB: 4,
        dimensionsLabel: "140 x 60 px (4 - 30 KB, Black Ink)",
      },
      {
        id: "gst-doc",
        label: "PAN / Address Proof / Bank Cheque",
        width: 1000,
        height: 700,
        maxKB: 300,
        minKB: 30,
        dimensionsLabel: "Clear Document Scan (Max 300 KB, JPEG)",
      },
    ],
  },

  // 100. UDID Card (Swavlamban Divyangjan Portal)
  {
    id: "udid-card-swavlamban",
    title: "UDID Card (Swavlamban Portal)",
    category: "Citizen & CSC",
    slug: "udid-card-swavlamban-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Applicant Photo (15 - 100 KB)",
        width: 300,
        height: 380,
        maxKB: 100,
        minKB: 15,
        dimensionsLabel: "Passport Size (15 - 100 KB, JPG)",
      },
      {
        id: "sign",
        label: "Applicant Signature (3 - 30 KB)",
        width: 280,
        height: 120,
        maxKB: 30,
        minKB: 3,
        dimensionsLabel: "Clear Signature / Thumb (3 - 30 KB, JPG)",
      },
      {
        id: "disability-cert",
        label: "Address / Disability Certificate",
        width: 1200,
        height: 1600,
        maxKB: 500,
        minKB: 20,
        dimensionsLabel: "Document Scan (10 - 500 KB, JPG)",
      },
    ],
  },

  // 101. PM Kisan / PM Awas / State Welfare & Marriage Registration
  {
    id: "pm-kisan-welfare-portals",
    title: "PM Kisan / State Welfare & Marriage Registration",
    category: "Citizen & CSC",
    slug: "pm-kisan-welfare-portal-photo-resizer",
    subDocs: [
      {
        id: "photo",
        label: "Applicant Passport Photo",
        width: 200,
        height: 230,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "200 x 230 px (10 - 50 KB, JPG)",
      },
      {
        id: "couple-photo",
        label: "Joint / Couple Photo (Marriage Portal)",
        width: 400,
        height: 300,
        maxKB: 100,
        minKB: 20,
        dimensionsLabel: "400 x 300 px Horizontal (20 - 100 KB)",
      },
      {
        id: "land-doc",
        label: "Land Record / Bank Passbook Scan",
        width: 1000,
        height: 1300,
        maxKB: 200,
        minKB: 30,
        dimensionsLabel: "Clear Proof Scan (30 - 200 KB, JPG)",
      },
    ],
  },

  // --- M. HIGH-RPM GLOBAL & FOREIGNER VISAS + STUDY ABROAD ---

  // 102. Indian e-Visa & Regular Visa (For Foreign Nationals / FRRO)
  {
    id: "indian-evisa-frro",
    title: "Indian e-Visa & FRRO Photo (Foreigners)",
    category: "Global Visas",
    slug: "indian-evisa-frro-photo-resizer",
    subDocs: [
      {
        id: "regular-visa",
        label: "India Regular Visa / FRRO (10 - 300 KB)",
        width: 600,
        height: 600,
        maxKB: 300,
        minKB: 10,
        dimensionsLabel: "Square 1:1 (350-1000 px, 10 - 300 KB, White BG)",
      },
      {
        id: "e-visa",
        label: "India e-Visa Online (Up to 1 MB)",
        width: 800,
        height: 800,
        maxKB: 950,
        minKB: 20,
        dimensionsLabel: "Square 1:1 (800 x 800 px, No Glasses, JPEG)",
      },
    ],
  },

  // 103. Singapore / Vietnam / Thailand / Sri Lanka Visa
  {
    id: "singapore-vietnam-sea-visa",
    title: "Singapore / Vietnam / Thailand Visa Photo",
    category: "Global Visas",
    slug: "singapore-vietnam-southeast-asia-visa-photo-resizer",
    subDocs: [
      {
        id: "singapore-ica",
        label: "Singapore ICA Online (400 x 514 px)",
        width: 400,
        height: 514,
        maxKB: 150,
        minKB: 20,
        dimensionsLabel: "Exact 400 x 514 px (Within 3 Months, White BG)",
      },
      {
        id: "vietnam-evisa",
        label: "Vietnam e-Visa (4 x 6 cm Portrait)",
        width: 472,
        height: 709,
        maxKB: 1500,
        minKB: 50,
        dimensionsLabel: "4 x 6 cm Portrait (No Glasses, Under 2 MB)",
      },
      {
        id: "thailand-sea",
        label: "Thailand / Sri Lanka Visa (35 x 45 mm)",
        width: 413,
        height: 531,
        maxKB: 300,
        minKB: 30,
        dimensionsLabel: "35 x 45 mm (300 DPI, Plain White BG)",
      },
    ],
  },

  // 104. Australia / New Zealand / Japan / South Korea Visa
  {
    id: "australia-japan-korea-visa",
    title: "Australia / New Zealand / Japan / Korea Visa",
    category: "Global Visas",
    slug: "australia-japan-korea-visa-photo-resizer",
    subDocs: [
      {
        id: "aus-jp-kr",
        label: "Australia / Japan / South Korea (35 x 45 mm)",
        width: 413,
        height: 531,
        maxKB: 500,
        minKB: 30,
        dimensionsLabel: "35 x 45 mm (300 DPI, Plain White BG)",
      },
      {
        id: "nz-digital",
        label: "New Zealand Online Visa (3:4 Portrait)",
        width: 900,
        height: 1200,
        maxKB: 1500,
        minKB: 500,
        dimensionsLabel: "900 x 1200 px (3:4 Ratio, 500 KB - 3 MB)",
      },
      {
        id: "japan-square",
        label: "Japan Consulate Square (45 x 45 mm)",
        width: 531,
        height: 531,
        maxKB: 300,
        minKB: 30,
        dimensionsLabel: "45 x 45 mm Square (Mumbai / Select Consulates)",
      },
    ],
  },

  // 105. Saudi Arabia (Umrah / Hajj / Work) & GCC Visas
  {
    id: "saudi-gcc-umrah-visa",
    title: "Saudi (Umrah / Hajj) / Qatar / Oman / Kuwait Visa",
    category: "Global Visas",
    slug: "saudi-gcc-umrah-visa-photo-resizer",
    subDocs: [
      {
        id: "saudi-evisa",
        label: "Saudi e-Visa / Umrah (200 x 200 px)",
        width: 200,
        height: 200,
        maxKB: 100,
        minKB: 5,
        dimensionsLabel: "200 x 200 px Square (5 - 100 KB, White BG)",
      },
      {
        id: "gcc-portrait",
        label: "Qatar / Oman / Kuwait Visa (35 x 45 mm)",
        width: 413,
        height: 531,
        maxKB: 300,
        minKB: 20,
        dimensionsLabel: "35 x 45 mm (White BG, 20 - 300 KB)",
      },
    ],
  },

  // 106. Study Abroad (IELTS / GRE / GMAT / TOEFL / Universities)
  {
    id: "study-abroad-ielts-gre",
    title: "Study Abroad (IELTS / GRE / GMAT / TOEFL)",
    category: "Education",
    slug: "ielts-gre-gmat-study-abroad-photo-resizer",
    subDocs: [
      {
        id: "passport-std",
        label: "International University Photo (35 x 45 mm)",
        width: 413,
        height: 531,
        maxKB: 300,
        minKB: 20,
        dimensionsLabel: "35 x 45 mm (300 DPI, Plain White BG)",
      },
      {
        id: "square-us",
        label: "US University / Portal Square (600 x 600)",
        width: 600,
        height: 600,
        maxKB: 300,
        minKB: 20,
        dimensionsLabel: "2 x 2 inch (600 x 600 px, JPG)",
      },
    ],
  },

  // --- N. SOCIAL MEDIA, CREATORS & JOB PROFILES (EVERGREEN TRAFFIC) ---

  // 107. LinkedIn, Resume / CV & Naukri Profile
  {
    id: "linkedin-resume-naukri",
    title: "LinkedIn, Resume / CV & Naukri Photo",
    category: "Social & Profiles",
    slug: "linkedin-resume-naukri-photo-resizer",
    subDocs: [
      {
        id: "linkedin-dp",
        label: "LinkedIn / Naukri Profile DP (400 x 400)",
        width: 400,
        height: 400,
        maxKB: 200,
        minKB: 20,
        dimensionsLabel: "400 x 400 px Square (Crisp Headshot)",
      },
      {
        id: "linkedin-banner",
        label: "LinkedIn Cover Banner (1584 x 396)",
        width: 1584,
        height: 396,
        maxKB: 500,
        minKB: 50,
        dimensionsLabel: "1584 x 396 px (4:1 Banner)",
      },
      {
        id: "resume-photo",
        label: "Resume / CV Passport Photo (Under 50 KB)",
        width: 240,
        height: 300,
        maxKB: 50,
        minKB: 10,
        dimensionsLabel: "240 x 300 px (Lightweight for PDF CV)",
      },
    ],
  },

  // 108. YouTube Thumbnail, Banner & Channel DP
  {
    id: "youtube-creator-sizes",
    title: "YouTube Thumbnail, Banner & Profile DP",
    category: "Social & Profiles",
    slug: "youtube-thumbnail-banner-resizer",
    subDocs: [
      {
        id: "yt-thumb",
        label: "YouTube Thumbnail (1280 x 720)",
        width: 1280,
        height: 720,
        maxKB: 1800,
        minKB: 50,
        dimensionsLabel: "1280 x 720 px (16:9 HD, Under 2 MB)",
      },
      {
        id: "yt-dp",
        label: "YouTube Channel Icon (800 x 800)",
        width: 800,
        height: 800,
        maxKB: 500,
        minKB: 30,
        dimensionsLabel: "800 x 800 px Square",
      },
      {
        id: "yt-banner",
        label: "YouTube Channel Banner (2560 x 1440)",
        width: 2560,
        height: 1440,
        maxKB: 2500,
        minKB: 100,
        dimensionsLabel: "2560 x 1440 px (16:9 Channel Art)",
      },
    ],
  },

  // 109. Instagram Post, Reel Cover, Story & DP
  {
    id: "instagram-sizes",
    title: "Instagram Post, Reel Cover, Story & DP",
    category: "Social & Profiles",
    slug: "instagram-post-story-dp-resizer",
    subDocs: [
      {
        id: "ig-portrait",
        label: "Instagram Portrait Post (1080 x 1350)",
        width: 1080,
        height: 1350,
        maxKB: 1000,
        minKB: 50,
        dimensionsLabel: "1080 x 1350 px (4:5 Feed Post)",
      },
      {
        id: "ig-square",
        label: "Instagram Square Post (1080 x 1080)",
        width: 1080,
        height: 1080,
        maxKB: 1000,
        minKB: 50,
        dimensionsLabel: "1080 x 1080 px (1:1 Square)",
      },
      {
        id: "ig-story-reel",
        label: "Instagram Story / Reel Cover (1080 x 1920)",
        width: 1080,
        height: 1920,
        maxKB: 1500,
        minKB: 50,
        dimensionsLabel: "1080 x 1920 px (9:16 Vertical)",
      },
      {
        id: "ig-dp",
        label: "Instagram Profile DP (320 x 320)",
        width: 320,
        height: 320,
        maxKB: 200,
        minKB: 15,
        dimensionsLabel: "320 x 320 px Square",
      },
    ],
  },

  // 110. WhatsApp DP, Facebook & X (Twitter)
  {
    id: "whatsapp-facebook-x",
    title: "WhatsApp DP, Facebook & X (Twitter)",
    category: "Social & Profiles",
    slug: "whatsapp-dp-facebook-x-photo-resizer",
    subDocs: [
      {
        id: "wa-dp",
        label: "WhatsApp Profile DP (500 x 500)",
        width: 500,
        height: 500,
        maxKB: 300,
        minKB: 20,
        dimensionsLabel: "500 x 500 px (1:1 Full Square DP)",
      },
      {
        id: "fb-cover",
        label: "Facebook Cover Photo (820 x 312)",
        width: 820,
        height: 312,
        maxKB: 400,
        minKB: 30,
        dimensionsLabel: "820 x 312 px Desktop Cover",
      },
      {
        id: "x-header",
        label: "X (Twitter) Header Banner (1500 x 500)",
        width: 1500,
        height: 500,
        maxKB: 500,
        minKB: 30,
        dimensionsLabel: "1500 x 500 px (3:1 Banner)",
      },
    ],
  },

  // --- O. E-COMMERCE & FOOD DELIVERY SELLERS ---

  // 111. Amazon, Flipkart & Meesho Seller Catalog
  {
    id: "ecommerce-seller-products",
    title: "Amazon, Flipkart & Meesho Product Images",
    category: "E-Commerce Sellers",
    slug: "amazon-flipkart-meesho-product-image-resizer",
    subDocs: [
      {
        id: "amazon-main",
        label: "Amazon / Meesho Square (1000 x 1000)",
        width: 1000,
        height: 1000,
        maxKB: 1000,
        minKB: 50,
        dimensionsLabel: "1000 x 1000 px (Zoom-Ready White BG)",
      },
      {
        id: "flipkart-fashion",
        label: "Flipkart Fashion Vertical (1100 x 1320)",
        width: 1100,
        height: 1320,
        maxKB: 1200,
        minKB: 50,
        dimensionsLabel: "1100 x 1320 px (Apparel / Footwear)",
      },
    ],
  },

  // 112. Swiggy & Zomato Restaurant Menu Photos
  {
    id: "swiggy-zomato-menu",
    title: "Swiggy & Zomato Menu Dish Photos",
    category: "E-Commerce Sellers",
    slug: "swiggy-zomato-menu-photo-resizer",
    subDocs: [
      {
        id: "menu-square",
        label: "Dish Square Image (1000 x 1000)",
        width: 1000,
        height: 1000,
        maxKB: 800,
        minKB: 50,
        dimensionsLabel: "1000 x 1000 px (1:1 Menu Card)",
      },
      {
        id: "menu-banner",
        label: "Restaurant Banner (1200 x 675)",
        width: 1200,
        height: 675,
        maxKB: 1000,
        minKB: 50,
        dimensionsLabel: "1200 x 675 px (16:9 Storefront Cover)",
      },
    ],
  },
];