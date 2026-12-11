import type { SkillCategory, Project } from "./types";
import { projects } from "./projects";

export const skills: SkillCategory[] = [
  {
    id: "languages",
    code: "SYS // 01",
    label: "Core Languages",
    summary: "Typed systems, JVM, low-level DSA, and scripting runtimes.",
    icon: "code",
    items: ["TypeScript", "Python", "Java", "Kotlin", "C++", "JavaScript", "Dart"],
  },
  {
    id: "frontend",
    code: "SYS // 02",
    label: "Frontend & Spatial UI",
    summary: "High-contrast interfaces, WebGL canvases, and motion engineering.",
    icon: "layers",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Three.js",
      "React Flow",
      "Framer Motion",
      "GSAP",
      "HTML5 Canvas",
      "Zustand",
    ],
  },
  {
    id: "backend",
    code: "SYS // 03",
    label: "Backend & Protocols",
    summary: "REST gateways, real-time sockets, WebRTC, and workflow engines.",
    icon: "server",
    items: ["FastAPI", "Node.js", "Express", "Django", "Flask", "Socket.IO", "LiveKit", "WebRTC"],
  },
  {
    id: "ai-ml",
    code: "SYS // 04",
    label: "AI, ML & Vision",
    summary: "Grounded LLM pipelines, predictive ML, AST analysis, and edge vision.",
    icon: "sparkles",
    items: [
      "Gemini API",
      "Ollama",
      "XGBoost",
      "SHAP",
      "scikit-learn",
      "PyTorch",
      "Qdrant",
      "Tree-sitter",
      "RapidOCR",
      "ML Kit",
      "MediaPipe",
      "TensorFlow Lite",
    ],
  },
  {
    id: "mobile",
    code: "SYS // 05",
    label: "Android & Cross-Platform",
    summary: "Multi-module Jetpack Compose, ARCore, and offline-first React Native.",
    icon: "smartphone",
    items: ["Jetpack Compose", "Hilt DI", "Room", "CameraX", "ARCore", "React Native", "Expo", "Flutter"],
  },
  {
    id: "data-infra",
    code: "SYS // 06",
    label: "Data, Graph & Infra",
    summary: "Relational modeling, graph stores, local persistence, and containers.",
    icon: "database",
    items: ["PostgreSQL", "Prisma", "SQLite", "Neo4j", "Redis", "MongoDB", "IndexedDB", "Docker", "Git"],
  },
];

/**
 * Resolves verified projects from `src/content/projects.ts` associated with a given technology.
 * Handles exact matches and normalized family aliases (e.g. `Django REST Framework` -> `Django`).
 */
const TECH_ALIASES: Record<string, string[]> = {
  Django: ["Django", "Django REST Framework"],
  "HTML5 Canvas": ["HTML5 Canvas", "HTML5"],
  "WebRTC": ["WebRTC", "LiveKit"],
  Git: ["Git", "Code-Radar-Solutions", "SCM"],
};

export function getProjectsForTech(tech: string): Project[] {
  const needles = TECH_ALIASES[tech] ?? [tech];
  const lowerNeedles = needles.map((n) => n.toLowerCase());

  return projects.filter((project) =>
    project.stack.some((s) => {
      const sl = s.toLowerCase();
      return lowerNeedles.some((needle) => sl === needle || sl.includes(needle));
    }),
  );
}

/**
 * Computes co-occurring technologies across the verified project graph so highlighting
 * reflects actual project pairings rather than hardcoded assumptions.
 */
export function getRelatedTech(tech: string): string[] {
  const matching = getProjectsForTech(tech);
  const counts = new Map<string, number>();

  for (const proj of matching) {
    for (const s of proj.stack) {
      if (s.toLowerCase() !== tech.toLowerCase()) {
        counts.set(s, (counts.get(s) ?? 0) + 1);
      }
    }
  }

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name]) => name);
}
