"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/content/types";
import { Icon } from "@/components/icons";
import { Tag } from "@/components/primitives";
import { cn } from "@/lib/utils";

const TONE = {
  lime: {
    badge: "border-accent bg-accent text-accent-foreground",
    border: "border-accent/60",
    text: "text-accent",
    pill: "border-accent/50 bg-accent/10 text-accent",
    dot: "bg-accent",
  },
  blue: {
    badge: "border-blue bg-blue text-white",
    border: "border-blue/60",
    text: "text-blue",
    pill: "border-blue/50 bg-blue/10 text-blue",
    dot: "bg-blue",
  },
  violet: {
    badge: "border-violet bg-violet text-white",
    border: "border-violet/60",
    text: "text-violet",
    pill: "border-violet/50 bg-violet/10 text-violet",
    dot: "bg-violet",
  },
} as const;

export function CaseStudyModal({
  project,
  indexNumber,
  allProjects,
  onSelectProject,
  onClose,
}: {
  project: Project | null;
  indexNumber: number;
  allProjects: Project[];
  onSelectProject: (project: Project) => void;
  onClose: () => void;
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowRight" && allProjects.length > 1) {
        const idx = allProjects.findIndex((p) => p.slug === project.slug);
        if (idx >= 0) {
          const next = allProjects[(idx + 1) % allProjects.length];
          if (next) onSelectProject(next);
        }
      }
      if (e.key === "ArrowLeft" && allProjects.length > 1) {
        const idx = allProjects.findIndex((p) => p.slug === project.slug);
        if (idx >= 0) {
          const prev = allProjects[(idx - 1 + allProjects.length) % allProjects.length];
          if (prev) onSelectProject(prev);
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, allProjects, onSelectProject, onClose]);

  if (!project) return null;

  const tone = TONE[project.accentTone ?? "lime"];
  const numLabel = String(indexNumber).padStart(2, "0");
  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx >= 0 ? allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length] : null;
  const nextProject =
    currentIdx >= 0 ? allProjects[(currentIdx + 1) % allProjects.length] : null;
  const prevNum =
    prevProject && currentIdx >= 0
      ? String(((currentIdx - 1 + allProjects.length) % allProjects.length) + 1).padStart(2, "0")
      : "";
  const nextNum =
    nextProject && currentIdx >= 0
      ? String(((currentIdx + 1) % allProjects.length) + 1).padStart(2, "0")
      : "";

  const images = project.images ?? [];
  const activeImg = images[activeImageIdx] ?? images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col border-2 border-border-strong bg-[#0A0C0F] text-foreground shadow-brutal">
        {/* Sticky modal header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span className={cn("border px-2 py-0.5 font-bold", tone.badge)}>
              CASE STUDY {"//"} {numLabel}
            </span>
            <span className="truncate text-muted">{project.domainLabel}</span>
            <span className="hidden border border-border bg-elevated px-2 py-0.5 text-subtle sm:inline">
              {project.tier === "flagship" ? "FLAGSHIP" : "FEATURED"} · {project.period}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center gap-2 border border-border-strong bg-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <span>Close</span>
            <Icon name="x" width={14} height={14} />
          </button>
        </div>

        {/* Scrollable case study body */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
          <div className="space-y-8">
            {/* Title + one-line product summary + links */}
            <header className="border-b border-border pb-6">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                {project.role && <span>{project.role}</span>}
                <span>·</span>
                <span className={tone.text}>{project.status.toUpperCase()}</span>
              </div>

              <h3
                id="case-study-modal-title"
                className="mt-2 font-display text-3xl font-bold uppercase leading-[0.98] tracking-tight text-foreground sm:text-5xl"
              >
                {project.name}
              </h3>

              <p className="mt-3 max-w-3xl text-lg font-medium leading-snug text-foreground/95 sm:text-xl">
                {project.tagline}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                {project.description ?? project.summary}
              </p>

              {project.links && project.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={cn(
                        "inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors",
                        link.icon === "external"
                          ? "border-accent bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
                          : "border-border-strong bg-elevated text-foreground hover:border-accent hover:text-accent",
                      )}
                    >
                      <Icon name={link.icon ?? "external"} width={14} height={14} />
                      <span>{link.label}</span>
                      <Icon name="arrow-up-right" width={12} height={12} />
                    </a>
                  ))}
                </div>
              )}
            </header>

            {/* Real screenshots / assets gallery if verified */}
            {images.length > 0 && activeImg && (
              <section aria-label="Verified project screenshots" className="border border-border bg-surface p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest text-subtle">
                  <span>
                    VERIFIED PRODUCT ARTIFACT {"//"} {activeImageIdx + 1} OF {images.length}
                  </span>
                  {activeImg.caption && <span className="text-muted">{activeImg.caption}</span>}
                </div>

                <div className="relative flex max-h-[380px] items-center justify-center overflow-hidden border border-border bg-[#070809] p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeImg.src}
                    alt={activeImg.alt}
                    className="max-h-[360px] w-auto max-w-full object-contain"
                  />
                </div>

                {images.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {images.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImageIdx(i)}
                        className={cn(
                          "border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors",
                          i === activeImageIdx
                            ? "border-accent bg-accent/15 text-accent"
                            : "border-border bg-elevated text-muted hover:text-foreground",
                        )}
                      >
                        View 0{i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Problem Solved + Engineering Contribution grid */}
            <div className="grid gap-4 md:grid-cols-2">
              {project.problemSolved && (
                <div className="border border-border bg-surface p-5">
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                    <span className={cn("h-2 w-2", tone.dot)} aria-hidden="true" />
                    <span>01 {"//"} Problem Solved</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90">{project.problemSolved}</p>
                </div>
              )}

              {project.contribution && (
                <div className={cn("border bg-surface p-5", tone.border)}>
                  <div className={cn("mb-2 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]", tone.text)}>
                    <span className={cn("h-2 w-2", tone.dot)} aria-hidden="true" />
                    <span>02 {"//"} My Engineering Contribution</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90">{project.contribution}</p>
                </div>
              )}
            </div>

            {/* Key Capabilities */}
            <div>
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                03 {"//"} Key Engineering Capabilities
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 border border-border bg-surface/75 p-3.5 text-sm leading-relaxed text-foreground/90"
                  >
                    <Icon name="check" width={14} height={14} className={cn("mt-1 shrink-0", tone.text)} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture breakdown if available */}
            {project.architecture && (
              <div className="space-y-5 border border-border bg-[#070809] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    04 {"//"} Verified System Architecture
                  </h4>
                  {project.architecture.verification && (
                    <span className="font-mono text-[11px] text-muted">
                      {project.architecture.verification}
                    </span>
                  )}
                </div>

                {/* Pipeline strip */}
                <div>
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-subtle">
                    Execution Pipeline
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                    {project.architecture.pipeline.map((stage, i) => (
                      <div key={stage} className="flex items-center gap-1.5">
                        <span className="border border-border-strong bg-surface px-2.5 py-1 text-foreground">
                          {stage}
                        </span>
                        {i < project.architecture!.pipeline.length - 1 && (
                          <span className={tone.text}>→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architectural layers */}
                <div className="grid gap-3 md:grid-cols-3">
                  {project.architecture.layers.map((layer) => (
                    <div key={layer.layer} className="border border-border bg-surface p-3.5">
                      <div className={cn("font-mono text-[10px] uppercase tracking-widest", tone.text)}>
                        {layer.layer}
                      </div>
                      <div className="mt-1 font-mono text-xs font-semibold text-foreground">
                        {layer.component}
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-muted">{layer.detail}</p>
                    </div>
                  ))}
                </div>

                {/* Key Engineering Decisions */}
                <div>
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-widest text-subtle">
                    Trade-offs & Engineering Decisions
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-muted">
                    {project.architecture.decisions.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className={tone.text}>›</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Stack */}
            <div>
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
                {project.architecture ? "05" : "04"} {"//"} Technology Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Tag key={tech} tone="neutral">
                    {tech}
                  </Tag>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky modal footer with prev/next case study cycling */}
        {prevProject && nextProject && (
          <div className="flex items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3 sm:px-6">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="inline-flex items-center gap-2 border border-border bg-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <span>← {prevNum}</span>
              <span className="hidden sm:inline">{prevProject.name}</span>
            </button>

            <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
              ESC CLOSE · ← / → STEP EXHIBITION
            </span>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex items-center gap-2 border border-border bg-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <span className="hidden sm:inline">{nextProject.name}</span>
              <span>{nextNum} →</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
