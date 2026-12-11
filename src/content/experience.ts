import type { ExperienceItem } from "./types";

export const experience: ExperienceItem[] = [
  {
    id: "yotavix-cofounder",
    role: "Co-Founder & Lead Full-Stack Developer",
    organization: "YOTAVIX",
    kind: "venture",
    location: "Remote · India",
    start: "2026",
    end: "Present",
    summary:
      "Co-founded a two-person digital product studio engineering conversion-focused web systems, technical SEO foundations, and full-stack digital experiences from design architecture through production deployment.",
    highlights: [
      "Architected and built the YOTAVIX studio web platform with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, and transactional Nodemailer inquiry workflows.",
      "Designed and shipped interactive showcase concepts including Summit Roofing (home-services conversion architecture deployed on Vercel) with desktop and mobile editorial layouts.",
      "Managed end-to-end engineering execution: system architecture, responsive UI craft, technical SEO structure, and automated browser visual verification with Puppeteer.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Node.js", "Nodemailer"],
  },
  {
    id: "skillbridge-lead",
    role: "Project Lead & Backend Architect",
    organization: "SkillBridge (4-Member Engineering Team)",
    kind: "leadership",
    location: "Chitkara University",
    start: "2025",
    end: "2026",
    summary:
      "Led a four-developer team building a real-time peer skill-exchange and mentorship web platform featuring live WebRTC video rooms and relational skill matching.",
    highlights: [
      "Designed the normalized PostgreSQL schema in Prisma ORM and architected Express 5 REST APIs for skill matching, swap requests, scheduling, and document exchange.",
      "Integrated Socket.IO real-time messaging/call-signaling and LiveKit SFU WebRTC tokens for in-browser HD video mentorship sessions.",
      "Coordinated sprint planning, feature integration, and Git-based code reviews across frontend and backend tracks.",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Prisma", "Socket.IO", "LiveKit"],
    url: "https://github.com/Yogesh5201/Skill_Bridge",
  },
  {
    id: "independent-systems",
    role: "Solo System Architect & AI Systems Builder",
    organization: "Independent R&D Engineering Portfolio",
    kind: "role",
    location: "India",
    start: "2024",
    end: "Present",
    summary:
      "Designed, built, and tested 40+ full-stack products, ML evaluation pipelines, native Android spatial vision apps, and deterministic domain engines.",
    highlights: [
      "Built MEDNEXUS (hybrid 3D clinical intelligence + FastAPI + OCR), TruckLogic (FMCSA HOS state-machine router), Atlas AI (Tree-sitter AST + XGBoost/SHAP + CodeBERT RAG), and AURA (native Kotlin AR vision assistant).",
      "Enforced deterministic safety boundaries and offline validation harnesses across domain-critical apps (e.g., 44 backend tests in MEDNEXUS, 9 HOS engine tests in TruckLogic, 13 DAG/SSRF tests in AetherFlow).",
    ],
    stack: ["TypeScript", "Python", "FastAPI", "Django", "Kotlin", "Next.js", "Three.js", "PostgreSQL"],
    url: "https://github.com/Yogesh5201",
  },
];
