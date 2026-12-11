"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { skills, getProjectsForTech, getRelatedTech } from "@/content";
import { Section } from "@/components/primitives";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Skills({ index }: { index?: string }) {
  const [selectedTech, setSelectedTech] = useState<string>("TypeScript");
  const [showAllBuilds, setShowAllBuilds] = useState(false);

  const associatedProjects = useMemo(() => getProjectsForTech(selectedTech), [selectedTech]);
  const relatedTechs = useMemo(() => new Set(getRelatedTech(selectedTech)), [selectedTech]);

  const selectTechnology = (tech: string) => {
    setSelectedTech(tech);
    setShowAllBuilds(false);
  };

  const visibleProjects = showAllBuilds ? associatedProjects : associatedProjects.slice(0, 5);

  return (
    <Section
      id="skills"
      index={index}
      eyebrow="Technical Arsenal"
      title="Technologies Mapped to Production Code"
      description="Click any technology node below to trace co-occurring stacks and inspect every verified build engineered with it."
    >
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr] lg:items-start">
        {/* Interactive Stack Matrix */}
        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((category) => (
            <div key={category.id} className="border border-border bg-surface p-5">
              <div className="mb-3 flex items-start justify-between gap-3 border-b border-border pb-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-border bg-canvas text-accent">
                    <Icon name={category.icon} width={15} height={15} />
                  </span>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                    {category.label}
                  </h3>
                </div>
                <span className="shrink-0 whitespace-nowrap pt-1 font-mono text-[10px] text-subtle">
                  {category.code}
                </span>
              </div>

              <p className="mb-3 text-xs leading-relaxed text-muted">{category.summary}</p>

              <ul className="flex flex-wrap gap-1.5">
                {category.items.map((item) => {
                  const isSelected = selectedTech === item;
                  const isRelated = relatedTechs.has(item);
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => selectTechnology(item)}
                        aria-pressed={isSelected}
                        className={cn(
                          "border px-2.5 py-1 font-mono text-[11px] transition-colors",
                          isSelected
                            ? "border-accent bg-accent font-semibold text-accent-foreground shadow-brutal-lime-sm"
                            : isRelated
                              ? "border-blue/70 bg-blue/15 text-foreground"
                              : "border-border bg-canvas text-muted hover:border-border-strong hover:text-foreground",
                        )}
                      >
                        {item}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Live Project Association Inspector (Zero inner clipping) */}
        <aside className="flex flex-col justify-between border border-border-strong bg-surface p-6 lg:sticky lg:top-20">
          <div>
            <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[11px] uppercase">
              <span className="text-accent">NODE {"//"} {selectedTech}</span>
              <span className="tabular-nums text-subtle">{associatedProjects.length} VERIFIED BUILDS</span>
            </div>

            {relatedTechs.size > 0 && (
              <div className="mt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-subtle">
                  Frequently Paired With
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {Array.from(relatedTechs).map((rt) => (
                    <button
                      key={rt}
                      type="button"
                      onClick={() => selectTechnology(rt)}
                      className="border border-blue/40 bg-blue/10 px-2 py-0.5 font-mono text-[10px] text-blue transition-colors hover:border-blue"
                    >
                      {rt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-subtle">
                Verified Implementations
              </p>

              {associatedProjects.length === 0 ? (
                <p className="border border-dashed border-border p-4 font-mono text-xs text-muted">
                  Core foundational language/tool applied across problem-solving and engineering tracks.
                </p>
              ) : (
                <div className="space-y-2">
                  <ul className="space-y-2">
                    {visibleProjects.map((proj) => {
                      const href = proj.tier === "archive" ? "/#archive" : `/#project-${proj.slug}`;
                      return (
                        <li key={proj.slug}>
                          <Link
                            href={href}
                            onClick={() => {
                              if (proj.tier === "archive") {
                                setTimeout(() => {
                                  window.dispatchEvent(
                                    new CustomEvent("inspect-archive-project", { detail: proj.slug }),
                                  );
                                }, 150);
                              }
                            }}
                            className="group flex items-start justify-between gap-3 border border-border bg-canvas p-3 transition-colors hover:border-accent"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-display text-sm font-bold uppercase text-foreground group-hover:text-accent">
                                  {proj.name}
                                </span>
                                <span className="font-mono text-[9px] uppercase text-subtle">
                                  {proj.tier}
                                </span>
                              </div>
                              <p className="mt-0.5 text-xs text-muted">{proj.tagline}</p>
                            </div>
                            <Icon
                              name="arrow-up-right"
                              width={14}
                              height={14}
                              className="mt-1 shrink-0 text-subtle group-hover:text-accent"
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>

                  {associatedProjects.length > 5 && (
                    <button
                      type="button"
                      onClick={() => setShowAllBuilds((s) => !s)}
                      className="w-full border border-border bg-canvas py-2 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      {showAllBuilds
                        ? "Show Top 5"
                        : `Expand All ${associatedProjects.length} Verified Builds`}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 border-t border-border pt-3 font-mono text-[10px] uppercase tracking-wider text-subtle">
            100% computed from src/content/projects*.ts
          </div>
        </aside>
      </div>
    </Section>
  );
}
