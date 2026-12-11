import type { Stat } from "./types";
import { projects } from "./projects";

export const stats: Stat[] = [
  {
    label: "Academic CGPA",
    value: "9.54/10",
    hint: "Chitkara University · B.E. CSE (2024–2028) · Top 5%",
  },
  {
    label: "Verified Builds",
    value: String(projects.length),
    hint: "Full-stack platforms, AI/ML engines, Android & lab systems",
  },
  {
    label: "DSA Solved",
    value: "600+",
    hint: "LeetCode (Yogesh_Kumar697) & HackerRank across Java, C++, Python",
  },
  {
    label: "Venture Role",
    value: "YOTAVIX",
    hint: "Co-Founder & Lead Full-Stack Developer",
  },
];
