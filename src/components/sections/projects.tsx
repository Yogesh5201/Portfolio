"use client";

import { useState } from "react";
import type { Project } from "@/content/types";
import { getFlagshipProjects, getFeaturedProjects } from "@/content";
import { Section } from "@/components/primitives";
import { FlagshipShowcase } from "./flagships";
import { FeaturedSystems } from "./featured-systems";
import { CaseStudyModal } from "@/components/case-study-modal";

const EXHIBITION_PROJECTS: Project[] = [
  ...getFlagshipProjects(),
  ...getFeaturedProjects(),
];

export function Projects({ index }: { index?: string }) {
  const [selected, setSelected] = useState<{ project: Project; indexNumber: number } | null>(null);

  const handleOpen = (project: Project, indexNumber: number) => {
    setSelected({ project, indexNumber });
  };

  const handleSelectFromModal = (project: Project) => {
    const idx = EXHIBITION_PROJECTS.findIndex((p) => p.slug === project.slug);
    setSelected({ project, indexNumber: idx >= 0 ? idx + 1 : 1 });
  };

  return (
    <Section
      id="work"
      index={index}
      eyebrow="Selected Engineering Work"
      title="Curated Exhibition: 10 Engineered Products"
      description="Four flagship architectures and six additional featured systems — each presented with its own product environment, engineering problem statement, direct contributions, interactive inspection instruments, and full case study."
    >
      <FlagshipShowcase onOpenCaseStudy={handleOpen} />
      <FeaturedSystems onOpenCaseStudy={handleOpen} />

      <CaseStudyModal
        project={selected?.project ?? null}
        indexNumber={selected?.indexNumber ?? 1}
        allProjects={EXHIBITION_PROJECTS}
        onSelectProject={handleSelectFromModal}
        onClose={() => setSelected(null)}
      />
    </Section>
  );
}
