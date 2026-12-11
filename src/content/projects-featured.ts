import type { Project } from "./types";

export const featuredProjects: Project[] = [
  {
    slug: "aetherflow",
    name: "AetherFlow",
    tagline: "Natural-language-to-DAG workflow automation engine with SSRF defense",
    summary:
      "Intelligent visual workflow automation platform compiling natural language prompts into Directed Acyclic Graphs, executing nodes via Kahn's Topological Sort with AES-256-GCM credential encryption and an SSRF egress guard.",
    description:
      "Engineered in pure ES6+ JavaScript, Next.js 14, React Flow v12, and Prisma/SQLite. Features draft-by-default execution safety, explicit live dispatch confirmation, AbortController cancellation, Test Run simulation vs. real YouTube/GitHub/Telegram/Resend handlers, and timezone-aware cron schedules.",
    problemSolved:
      "No-code automation builders either lock users behind fragile vendor runtimes or execute arbitrary webhooks without SSRF egress protection, credential encryption, or cycle-safe DAG validation.",
    contribution:
      "Implemented the O(V+E) Kahn topological runner with {{node.output}} templating and AbortController cancellation, built the AES-256-GCM vault + RFC-1918/loopback SSRF egress firewall, and wired Gemini 2.5 Flash NL-to-DAG compilation onto React Flow v12.",
    tier: "featured",
    primaryCategory: "Automation",
    categories: ["Automation", "AI/ML", "Full Stack"],
    domainLabel: "WORKFLOW ENGINE · DAG · SECURITY",
    role: "Solo Full-Stack Architect",
    accentTone: "lime",
    stack: [
      "Next.js",
      "React",
      "JavaScript",
      "React Flow",
      "Prisma",
      "SQLite",
      "Recharts",
      "Framer Motion",
      "Gemini API",
      "Docker",
    ],
    highlights: [
      "Kahn's Topological Sort O(V+E) engine validates DAGs, blocks cycles, interpolates {{node.output}} payloads, and supports real-time AbortController cancellation.",
      "Defense-in-depth security: AES-256-GCM authenticated secret storage, loopback/RFC-1918/metadata SSRF firewall, and sandboxed local file I/O.",
      "Separates Live Workflow Execution from Test Run simulation badges; verified 13/13 passing tests in tests/runner.test.js.",
    ],
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/AetherFlow", icon: "github" },
    ],
    status: "completed",
    period: "2026",
    weight: 360,
    featured: true,
  },
  {
    slug: "astrova",
    name: "ASTROVA",
    tagline: "Offline-first Vedic astrology engine separating Swiss Ephemeris math from AI",
    summary:
      "Cross-platform mobile & FastAPI platform decoupling deterministic Swiss Ephemeris astronomical math (D1–D60 charts, Vimshottari Dashas) from grounded Gemini 2.5 Flash synthesis.",
    description:
      "Astrova enforces a strict boundary between math and AI: pyswisseph computes planetary longitudes, house cusps, nakshatras, and multi-tier dashas into a frozen JSON contract validated identically in Python and TypeScript (@astrova/core), while Gemini 2.5 Flash only interprets verified facts with real-time UTC grounding and offline rule fallback.",
    problemSolved:
      "AI astrology apps routinely hallucinate planetary degrees, retrograde states, and Dasha timelines because LLMs attempt astronomical ephemeris math themselves without deterministic calculation.",
    contribution:
      "Designed the cross-language @astrova/core & FastAPI frozen JSON contract (621 test assertions), integrated offline SQLite + Swiss Ephemeris computation across D1–D60 charts and Vimshottari Dashas, and built the React Native / Expo dark mobile experience.",
    images: [
      {
        src: "/projects/astrova/kundli_houses.png",
        alt: "ASTROVA Kundli Houses dark mobile screen",
        caption: "Deterministic 12-house Kundli breakdown from Swiss Ephemeris",
      },
      {
        src: "/projects/astrova/dashas_timeline.png",
        alt: "ASTROVA Vimshottari Dashas timeline screen",
        caption: "UTC-grounded Mahadasha & Antardasha chronological timeline",
      },
      {
        src: "/projects/astrova/ai_interpretation_answer.png",
        alt: "ASTROVA grounded AI interpretation screen",
        caption: "Gemini 2.5 Flash explanation constrained strictly to computed chart facts",
      },
    ],
    tier: "featured",
    primaryCategory: "Android",
    categories: ["Android", "AI/ML", "Full Stack"],
    domainLabel: "MOBILE · COMPUTATIONAL ASTRONOMY · AI",
    role: "Creator & Lead Engineer",
    accentTone: "violet",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Python",
      "FastAPI",
      "Swiss Ephemeris",
      "SQLite",
      "Gemini API",
      "Docker",
    ],
    highlights: [
      "Two-stage cross-language contract harness (Python report_contract.py & TypeScript @astrova/core) validated against golden fixtures and 621 test assertions.",
      "Offline-first SQLite profile storage and deterministic local fallback interpreter when cloud connectivity is unavailable.",
      "Real-time atomic UTC grounding prevents chronological LLM hallucinations across Vimshottari Dasha timelines.",
    ],
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/Astronova", icon: "github" },
    ],
    status: "completed",
    period: "2026",
    weight: 350,
    featured: true,
  },
  {
    slug: "nexusos",
    name: "NEXUSOS",
    tagline: "AI-powered desktop operating system for web & Electron with 3D space canvas",
    summary:
      "Full desktop environment simulation featuring a draggable/snapping window manager, Monaco Code Studio with Pyodide, AI assistant, virtual file system, and native Chromium browsing in Electron.",
    description:
      "Built on Next.js 14, TypeScript, Electron 31.7, Three.js / React Three Fiber, Monaco Editor, and Zustand. Supports grid edge snapping, z-index window stacking, magnifying dock physics, Cmd/Ctrl+K command palette, offline localStorage persistence, optional Firebase/MongoDB sync, and Electron WebContentsView browsing.",
    problemSolved:
      "Browser sandboxes rarely deliver genuine multi-window ergonomics, persistent local file state, and full embedded Chromium + IDE execution across both web URLs and desktop shells.",
    contribution:
      "Architected the z-index/SnapZone window compositor and magnifying dock physics, built Code Studio (Monaco + Pyodide + live HTML preview), AI Assistant, Virtual File System, and dual Next.js/Electron WebContentsView packaging.",
    images: [
      {
        src: "/projects/nexusos/desktop.png",
        alt: "NEXUSOS 3D space canvas and window manager desktop",
        caption: "3D space canvas, floating glass/dark windows & magnifying dock",
      },
      {
        src: "/projects/nexusos/code-studio.png",
        alt: "NEXUSOS Monaco Code Studio IDE screenshot",
        caption: "Embedded Monaco Code Studio with live HTML/Pyodide execution",
      },
      {
        src: "/projects/nexusos/ai-assistant.png",
        alt: "NEXUSOS integrated AI Assistant screenshot",
        caption: "Context-aware Copilot app inside the desktop compositor",
      },
      {
        src: "/projects/nexusos/multitasking.png",
        alt: "NEXUSOS split-screen multitasking window snapping",
        caption: "SnapZone multi-window layout & z-index stacking",
      },
    ],
    tier: "featured",
    primaryCategory: "Developer Tools",
    categories: ["Developer Tools", "Full Stack", "AI/ML", "Experimental"],
    domainLabel: "WEB OS · ELECTRON · 3D WORKSPACE",
    role: "Solo System Architect",
    accentTone: "blue",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Electron",
      "Tailwind CSS",
      "Three.js",
      "Monaco Editor",
      "Zustand",
      "Gemini API",
      "MongoDB",
      "Firebase",
    ],
    highlights: [
      "Complete window manager with drag, resize, SnapZone grid snapping, minimize-to-dock, and geometry restoration.",
      "Integrated Code Studio IDE (Monaco + live HTML/CSS/JS preview + Pyodide Python execution), AI Copilot, File Manager, Notes, Calendar, and Productivity Dashboard.",
      "Dual deployment target: instant browser web app or native Electron desktop shell with Chromium WebContentsView.",
    ],
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/Nexus-OS", icon: "github" },
    ],
    status: "completed",
    period: "2026",
    weight: 340,
    featured: true,
  },
  {
    slug: "skillbridge",
    name: "SkillBridge",
    tagline: "Real-time peer skill-exchange platform with WebRTC HD video & Socket.IO",
    summary:
      "Production-deployed mentorship and skill-swapping platform connecting learners via relational PostgreSQL skill matching, instant WebSocket chat, global call alerts, and LiveKit WebRTC video rooms.",
    description:
      "Led a 4-member engineering team from relational schema design to Vercel/Render cloud deployment. Features React 19 + Vite 7 frontend, Express 5 + Prisma + PostgreSQL backend, JWT authentication, session scheduling, document sharing, and peer review ratings.",
    problemSolved:
      "Peer learning communities fragment across separate chat apps, ad-hoc calendar links, and paid video tools without bilateral skill-barter matching or shared session state.",
    contribution:
      "Led the 4-member team as Project Lead & Backend Architect: designed the normalized Prisma/PostgreSQL skill-swap schema, implemented the Socket.IO real-time signaling + LiveKit WebRTC video integration, and deployed the Vercel + Render production stack.",
    images: [
      {
        src: "/projects/skillbridge/landing.png",
        alt: "SkillBridge live platform landing interface",
        caption: "Production React 19 + Vite dark platform entry view",
      },
      {
        src: "/projects/skillbridge/explore.png",
        alt: "SkillBridge mentor and skill matching explore view",
        caption: "Bilateral skill-swap discovery, mentor matching & session initiation",
      },
    ],
    tier: "featured",
    primaryCategory: "Full Stack",
    categories: ["Full Stack"],
    domainLabel: "REAL-TIME WEB · WEBRTC · TEAM LEAD",
    role: "Project Lead & Backend Architect",
    accentTone: "lime",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Socket.IO",
      "LiveKit",
    ],
    highlights: [
      "Dual real-time hub: Socket.IO for instant chat/presence/incoming call signaling + LiveKit SFU WebRTC for cryptographic HD video rooms.",
      "Normalized PostgreSQL schema with Prisma ORM covering teaching/learning skill junction tables, swap requests, meetings, documents, and ratings.",
      "Deployed across Vercel (frontend) and Render (Node.js API server) with 4-member Git code review workflow.",
    ],
    links: [
      { label: "Live Application", href: "https://skill-bridge-sigma-sable.vercel.app/", icon: "external" },
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/Skill_Bridge", icon: "github" },
    ],
    status: "live",
    period: "2025",
    weight: 330,
    featured: true,
  },
  {
    slug: "dev-ai",
    name: "Dev.AI",
    tagline: "Browser AI code editor with multi-language editing & Gemini chat assistance",
    summary:
      "Live-deployed browser coding studio integrating Monaco editing capabilities across 20+ languages with Google Gemini real-time completions, inline error diagnostics, and conversational code explanation.",
    description:
      "Focused keyboard-first development workspace connecting a React/TypeScript editor client with an Express + Gemini API backend to help developers write, debug, and understand code without leaving the browser.",
    problemSolved:
      "Switching between standalone code playgrounds, local terminals, and external AI chat tabs breaks developer flow during rapid prototyping, debugging, and algorithm interviews.",
    contribution:
      "Led architecture and built the TypeScript Monaco IDE frontend + Express/Gemini inference API, shipping inline conversational debugging, multi-language syntax support, and public Netlify deployment.",
    tier: "featured",
    primaryCategory: "Developer Tools",
    categories: ["Developer Tools", "AI/ML"],
    domainLabel: "DEVELOPER TOOLS · LIVE WEB APP",
    role: "Project Lead & Developer",
    accentTone: "blue",
    stack: ["React", "TypeScript", "Monaco Editor", "Gemini API", "Node.js", "Express"],
    highlights: [
      "Multi-language syntax highlighting and multi-file editing flow inside the browser.",
      "Inline Gemini AI chat panel for debugging, fix suggestions, and step-by-step code walkthroughs.",
      "Publicly deployed and accessible on Netlify.",
    ],
    links: [
      { label: "Live Demo", href: "https://devai-editor.netlify.app/", icon: "external" },
    ],
    status: "live",
    period: "2025",
    weight: 320,
    featured: true,
  },
  {
    slug: "pragyam",
    name: "PRAGYAM",
    tagline: "Confidential B2B rice brokerage platform across web, API & mobile monorepo",
    summary:
      "Multi-platform trading and brokerage management system enforcing strict buyer-seller intermediary anonymity at the database, API DTO, document, and admin operational levels.",
    description:
      "NPM workspaces monorepo pairing a Next.js 14 Web/Admin Portal, NestJS/Express TypeScript API with PostgreSQL 16 + Prisma + Redis, and a React Native / Expo Android & iOS mobile app alongside a dedicated brand portal.",
    problemSolved:
      "B2B agricultural brokerage breaks down if buyers and sellers bypass the broker after discovering identities, or if multi-surface web/mobile trade tools leak counterparty contact fields in API responses or PDFs.",
    contribution:
      "Architected the NPM workspaces monorepo across Next.js, TypeScript API (`PostgreSQL + Prisma + Redis`), and Expo mobile apps, enforcing the Absolute Intermediary Principle with lot anonymization (`PRG-1025`) and 12 automated confidentiality tests.",
    images: [
      {
        src: "/projects/pragyam/splash.png",
        alt: "PRAGYAM mobile & portal splash visual",
        caption: "PRAGYAM Enterprises multi-surface platform brand asset",
      },
      {
        src: "/projects/pragyam/icon.png",
        alt: "PRAGYAM platform application mark",
        caption: "PRAGYAM unified web & Expo Android/iOS emblem",
      },
    ],
    tier: "featured",
    primaryCategory: "Full Stack",
    categories: ["Full Stack", "Android"],
    domainLabel: "B2B MONOREPO · FINTECH WORKFLOW · MOBILE",
    role: "Full-Stack Monorepo Architect",
    accentTone: "violet",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "React Native",
      "Expo",
      "Docker",
    ],
    highlights: [
      "Enforces the Absolute Intermediary Principle: anonymized lot codes (PRG-1025), role-scoped DTO sanitization, and Super Admin deal control.",
      "Includes 12 automated security & confidentiality tests verifying buyer/seller identity isolation in apps/api/test/confidentiality.test.ts.",
      "Ships multi-target deployment configs for Docker Compose, Render, Railway, Vercel, and EAS Android keystore builds.",
    ],
    links: [
      { label: "GitHub Repository", href: "https://github.com/Yogesh5201/Pragyam-Enterprises", icon: "github" },
    ],
    status: "completed",
    period: "2026",
    weight: 310,
    featured: true,
  },
];
