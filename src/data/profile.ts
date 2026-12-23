export const profile = {
  name: "Dhia Dhaifullah",
  email: "dhaifullahdhia@gmail.com",
  phoneDisplay: "085117157742",
  phoneInternational: "6285117157742",
  location: "Makassar, Indonesia",
  githubUsername: "theaeltra",
  githubUrl: "https://github.com/theaeltra",
  /** Opsional — isi NEXT_PUBLIC_LINKEDIN_URL di .env.local jika sudah tersedia. */
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || null,
  /** File CV sudah tersedia di public/. Bisa diganti lewat NEXT_PUBLIC_CV_URL. */
  cvUrl: process.env.NEXT_PUBLIC_CV_URL || "/cv-dhiadhaifullah.pdf",
} as const;

export const education = {
  gpa: 3.52,
  gpaMax: 4,
} as const;

export const experienceMeta = {
  ideKreatif: { period: "2025–2026" },
  kpu: { period: "2024–2025" },
  labAssistant: { period: null },
  education: { period: "2021–2025" },
} as const;

export const productLinks = {
  sakuSultanIos: "https://apps.apple.com/id/app/saku-sultan/id6444094885",
  sakuSultanAndroid:
    "https://play.google.com/store/apps/details?id=com.saku_sultan&hl=en_US",
} as const;

export const siteConstants = {
  githubApiBase: "https://api.github.com",
  githubRevalidateSeconds: 3600,
} as const;
