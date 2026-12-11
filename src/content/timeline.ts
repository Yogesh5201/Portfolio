import type { TimelineEvent } from "./types";

export const timeline: TimelineEvent[] = [
  {
    id: "t-2024-start",
    date: "2024",
    title: "B.E. CSE Foundation — Chitkara University",
    description:
      "Enrolled in Computer Science & Engineering (2024–2028 batch), started competitive DSA training, earned HackerRank SQL (Intermediate) & CSS certifications, and built early web sandboxes.",
    kind: "education",
  },
  {
    id: "t-2025-hackathons",
    date: "2025-05",
    title: "AI Masterclass (96/100) & Star Programmer",
    description:
      "Scored 96/100 in Chitkara University's AI Masterclass assessment; selected for Star Programmer Hackathon (2024–25) and competed in ComSoc HackX 2025 & DICE Techinnovate 3.0.",
    kind: "achievement",
  },
  {
    id: "t-2025-fullstack",
    date: "2025-10",
    title: "Full-Stack Web, Extensions & Real-Time Apps",
    description:
      "Led the 4-member SkillBridge team (PostgreSQL + Socket.IO + LiveKit WebRTC), deployed Dev.AI on Netlify, and built EcoYodha, Safar 2.0, and EbidHub.",
    kind: "project",
  },
  {
    id: "t-2026-yotavix",
    date: "2026-03",
    title: "YOTAVIX Co-Founder & Industry Certifications",
    description:
      "Co-founded YOTAVIX as Lead Full-Stack Developer; completed Red Hat RH124 & RH134, Google Prompting Essentials, and IBM Generative AI Essentials; reached 600+ solved DSA problems & Flipkart GRID 8.0 Semifinals.",
    kind: "work",
  },
  {
    id: "t-2026-flagships",
    date: "2026-11",
    title: "Flagship Systems: MEDNEXUS, AURA, TruckLogic & Atlas AI",
    description:
      "Architected four complex domain systems spanning local-first 3D clinical intelligence, native Kotlin AR vision, FMCSA HOS routing, and Tree-sitter/XGBoost/CodeBERT codebase analysis alongside AetherFlow, Astrova, NexusOS, and Pragyam.",
    kind: "milestone",
  },
];

export const sortedTimeline = (): TimelineEvent[] =>
  [...timeline].sort((a, b) => b.date.localeCompare(a.date));
