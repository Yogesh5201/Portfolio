import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "Yogesh Kumar",
  initials: "YK",
  role: "Full-Stack Developer | AI Systems Engineer",
  headline: "I build systems that think, scale & solve.",
  subheadline:
    "B.E. CSE undergraduate at Chitkara University (2024–2028, 9.54 CGPA) and Co-Founder & Lead Full-Stack Developer at YOTAVIX. Builder of 40+ verified products across AI infrastructure, healthcare technology, logistics compliance, native Android, and developer tooling.",
  location: "India",
  timezone: "Asia/Kolkata",
  email: "yogeshkhatri697@gmail.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || process.env.URL || "https://yogeshkumar.dev",
  availability: {
    status: "open",
    label: "OPEN // SWE INTERNSHIPS, AI SYSTEMS & PRODUCT COLLABORATIONS",
  },
  resumeUrl: undefined,
  seo: {
    title: "Yogesh Kumar — Full-Stack Developer & AI Systems Engineer",
    description:
      "Engineering portfolio of Yogesh Kumar — Co-Founder at YOTAVIX and B.E. CSE student (9.54 CGPA) building full-stack platforms, AI/ML pipelines, clinical software, logistics engines, and native Android systems.",
    ogImage: "/opengraph-image",
    keywords: [
      "Yogesh Kumar",
      "Full-Stack Developer",
      "AI Systems Engineer",
      "YOTAVIX",
      "MEDNEXUS",
      "AURA",
      "TruckLogic",
      "Atlas AI",
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Kotlin",
      "Chitkara University",
    ],
  },
};
