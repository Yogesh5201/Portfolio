import { flagshipProjects } from "./projects-flagship";
import { featuredProjects } from "./projects-featured";
import { archiveProjects } from "./projects-archive";
import type { Project, ProjectCategory } from "./types";

export const projects: Project[] = [
  ...flagshipProjects,
  ...featuredProjects,
  ...archiveProjects,
];

export const projectCategories: readonly ProjectCategory[] = [
  "Full Stack",
  "AI/ML",
  "Android",
  "Developer Tools",
  "Automation",
  "Healthcare",
  "Experimental",
] as const;

export function sortedProjects(list: Project[] = projects): Project[] {
  return [...list].sort((a, b) => {
    const w = (b.weight ?? 0) - (a.weight ?? 0);
    if (w !== 0) return w;
    return b.period.localeCompare(a.period);
  });
}

export const getFlagshipProjects = (): Project[] =>
  sortedProjects(projects.filter((p) => p.tier === "flagship"));

export const getFeaturedProjects = (): Project[] =>
  sortedProjects(projects.filter((p) => p.tier === "featured"));

export const getArchiveProjects = (): Project[] =>
  sortedProjects(projects.filter((p) => p.tier === "archive"));

export const featuredProjectsList = (): Project[] =>
  sortedProjects().filter((p) => p.featured);
