"use client";

import { useEffect, useMemo, useState } from "react";
import { projects, getArchiveProjects, projectCategories } from "@/content";
import type { Project, ProjectCategory } from "@/content/types";
import { Section, Tag } from "@/components/primitives";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

const INITIAL_VISIBLE_COUNT = 12;

export function ProjectArchive({ index }: { index?: string }) {
  const [scope, setScope] = useState<"archive" | "all">("archive");
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"ledger" | "grid">("ledger");
  const [showAll, setShowAll] = useState(false);
  const [inspected, setInspected] = useState<Project | null>(null);

  const sourceList = useMemo(
    () => (scope === "archive" ? getArchiveProjects() : projects),
    [scope],
  );

  useEffect(() => {
    const onInspect = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail;
      const found = projects.find((p) => p.slug === slug);
      if (found) {
        if (found.tier !== "archive") setScope("all");
        setSelectedCategory("All");
        setSearch("");
        setShowAll(true);
        setInspected(found);
      }
    };
    window.addEventListener("inspect-archive-project", onInspect);
    return () => window.removeEventListener("inspect-archive-project", onInspect);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sourceList.filter((proj) => {
      const matchesCat =
        selectedCategory === "All" || proj.categories.includes(selectedCategory);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        proj.name.toLowerCase().includes(q) ||
        proj.tagline.toLowerCase().includes(q) ||
        proj.summary.toLowerCase().includes(q) ||
        proj.domainLabel.toLowerCase().includes(q) ||
        proj.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [sourceList, selectedCategory, search]);

  const isFilterActive = selectedCategory !== "All" || search.trim().length > 0;
  const visibleItems =
    isFilterActive || showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE_COUNT);
  const hasMore = !isFilterActive && filtered.length > INITIAL_VISIBLE_COUNT;

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: sourceList.length };
    for (const cat of projectCategories) {
      map[cat] = sourceList.filter((p) => p.categories.includes(cat)).length;
    }
    return map;
  }, [sourceList]);

  return (
    <Section
      id="archive"
      index={index}
      eyebrow="Engineering Ledger"
      title={`Project Archive (${projects.length} Verified Builds)`}
      description="Searchable and filterable catalog of all completed systems, Android apps, browser extensions, ML labs, and interactive experiments."
      actions={
        <div className="flex border border-border bg-surface font-mono text-[11px] uppercase">
          <button
            type="button"
            onClick={() => {
              setScope("archive");
              setShowAll(false);
            }}
            className={cn(
              "px-3 py-2 transition-colors",
              scope === "archive"
                ? "bg-accent font-semibold text-accent-foreground"
                : "text-muted hover:text-foreground",
            )}
          >
            Archive ({getArchiveProjects().length})
          </button>
          <button
            type="button"
            onClick={() => {
              setScope("all");
              setShowAll(false);
            }}
            className={cn(
              "border-l border-border px-3 py-2 transition-colors",
              scope === "all"
                ? "bg-accent font-semibold text-accent-foreground"
                : "text-muted hover:text-foreground",
            )}
          >
            All Systems ({projects.length})
          </button>
        </div>
      }
    >
      {/* Controls Toolbar */}
      <div className="mb-6 flex flex-col gap-4 border border-border bg-surface p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-3 border border-border bg-canvas px-3.5 py-2.5">
            <Icon name="search" width={15} height={15} className="shrink-0 text-accent" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by project, technology (Kotlin, FastAPI, Three.js), or domain..."
              aria-label="Search engineering archive"
              className="w-full bg-transparent font-mono text-xs text-foreground placeholder:text-subtle focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="font-mono text-[10px] uppercase text-muted hover:text-accent"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-muted">
              Showing <strong className="tabular-nums text-accent">{visibleItems.length}</strong> / {filtered.length}
            </span>
            <div className="flex border border-border bg-canvas font-mono text-[11px] uppercase">
              <button
                type="button"
                onClick={() => setViewMode("ledger")}
                className={cn(
                  "px-3 py-2",
                  viewMode === "ledger" ? "bg-elevated text-accent" : "text-muted hover:text-foreground",
                )}
              >
                Ledger
              </button>
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "border-l border-border px-3 py-2",
                  viewMode === "grid" ? "bg-elevated text-accent" : "text-muted hover:text-foreground",
                )}
              >
                Grid
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
          {(["All", ...projectCategories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px] uppercase transition-colors",
                  active
                    ? "border-accent bg-accent font-semibold text-accent-foreground"
                    : "border-border bg-canvas text-muted hover:border-border-strong hover:text-foreground",
                )}
              >
                <span>{cat}</span>
                <span className={active ? "text-accent-foreground/80" : "text-subtle"}>
                  [{categoryCounts[cat] ?? 0}]
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline Spec Sheet */}
      {inspected && (
        <div className="mb-6 border-2 border-accent bg-surface p-6 shadow-brutal-lime">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                <span className="bg-accent px-1.5 py-0.5 font-bold text-accent-foreground">
                  SPEC SHEET {"//"} {inspected.tier.toUpperCase()}
                </span>
                <span className="text-accent">{inspected.domainLabel}</span>
                <span className="text-muted">· {inspected.period}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase sm:text-3xl">
                {inspected.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted">{inspected.tagline}</p>
            </div>
            <button
              type="button"
              onClick={() => setInspected(null)}
              className="border border-border bg-canvas px-3 py-1.5 font-mono text-xs uppercase text-muted hover:border-accent hover:text-accent"
            >
              Close [×]
            </button>
          </div>

          <div className="mt-4 grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
            <div>
              <p className="text-sm leading-relaxed text-foreground/90">{inspected.summary}</p>
              {inspected.highlights.length > 0 && (
                <ul className="mt-4 space-y-2 text-xs text-muted">
                  {inspected.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="font-mono text-accent">{">"}</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex flex-col justify-between gap-4 border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
                  Verified Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {inspected.stack.map((tech) => (
                    <Tag key={tech} tone="neutral">
                      {tech}
                    </Tag>
                  ))}
                </div>
              </div>
              {inspected.links && inspected.links.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {inspected.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={l.href.startsWith("http") ? "noreferrer noopener" : undefined}
                      className="brutal-btn-primary inline-flex items-center gap-2 px-4 py-2 text-xs"
                    >
                      <Icon name={l.icon} width={14} height={14} />
                      {l.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Results View */}
      {filtered.length === 0 ? (
        <div className="border border-dashed border-border bg-surface p-12 text-center">
          <p className="font-mono text-sm uppercase text-muted">No archive systems match that filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearch("");
            }}
            className="mt-4 border border-accent px-4 py-2 font-mono text-xs uppercase text-accent hover:bg-accent hover:text-accent-foreground"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === "ledger" ? (
        <>
          {/* Mobile Stacked Cards (< md) */}
          <div className="space-y-2.5 md:hidden">
            {visibleItems.map((proj, idx) => {
              const isSelected = inspected?.slug === proj.slug;
              return (
                <div
                  key={proj.slug}
                  className={cn(
                    "border p-4 transition-colors",
                    isSelected ? "border-accent bg-accent/10" : "border-border bg-surface",
                  )}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase text-muted">
                    <span>
                      {String(idx + 1).padStart(2, "0")} · {proj.primaryCategory}
                    </span>
                    <span>{proj.period}</span>
                  </div>
                  <div className="mt-1.5 font-display text-base font-bold uppercase text-foreground">
                    {proj.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{proj.tagline}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
                    <div className="flex flex-wrap gap-1">
                      {proj.stack.slice(0, 3).map((t) => (
                        <span key={t} className="border border-border bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      {proj.links?.[0] && (
                        <a
                          href={proj.links[0].href}
                          target={proj.links[0].href.startsWith("http") ? "_blank" : undefined}
                          rel={proj.links[0].href.startsWith("http") ? "noreferrer noopener" : undefined}
                          aria-label={`${proj.name} external link`}
                          className="border border-border bg-canvas p-1.5 text-muted hover:border-accent hover:text-accent"
                        >
                          <Icon name={proj.links[0].icon} width={12} height={12} />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setInspected(isSelected ? null : proj)}
                        className="border border-border-strong bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase text-accent hover:bg-accent hover:text-accent-foreground"
                      >
                        {isSelected ? "Close [×]" : "Spec [+]"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop/Tablet Spec Ledger Table (md+) */}
          <div className="hidden overflow-x-auto border border-border bg-surface md:block">
            <table className="w-full text-left">
              <thead className="border-b border-border bg-canvas font-mono text-[10px] uppercase tracking-widest text-subtle">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Project</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Stack</th>
                  <th className="px-4 py-3">Year</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-sm">
                {visibleItems.map((proj, idx) => {
                  const isSelected = inspected?.slug === proj.slug;
                  return (
                    <tr
                      key={proj.slug}
                      className={cn(
                        "transition-colors",
                        isSelected ? "bg-accent/10" : "hover:bg-elevated/70",
                      )}
                    >
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-subtle">
                        {String(idx + 1).padStart(2, "0")}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => setInspected(isSelected ? null : proj)}
                          className="text-left focus:outline-none"
                        >
                          <div className="font-display font-bold uppercase text-foreground hover:text-accent">
                            {proj.name}
                          </div>
                          <div className="mt-0.5 text-xs text-muted">{proj.tagline}</div>
                        </button>
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] uppercase">
                        <Tag tone={proj.primaryCategory === "AI/ML" ? "violet" : proj.primaryCategory === "Full Stack" ? "blue" : "neutral"}>
                          {proj.primaryCategory}
                        </Tag>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {proj.stack.slice(0, 4).map((t) => (
                            <span key={t} className="border border-border bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-muted">
                              {t}
                            </span>
                          ))}
                          {proj.stack.length > 4 && (
                            <span className="font-mono text-[10px] text-subtle">+{proj.stack.length - 4}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-muted">{proj.period}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          {proj.links?.[0] && (
                            <a
                              href={proj.links[0].href}
                              target={proj.links[0].href.startsWith("http") ? "_blank" : undefined}
                              rel={proj.links[0].href.startsWith("http") ? "noreferrer noopener" : undefined}
                              aria-label={`${proj.name} external link`}
                              className="border border-border bg-canvas p-1.5 text-muted hover:border-accent hover:text-accent"
                            >
                              <Icon name={proj.links[0].icon} width={13} height={13} />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setInspected(isSelected ? null : proj)}
                            className="border border-border bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase text-foreground hover:border-accent hover:text-accent"
                          >
                            {isSelected ? "Close" : "Spec"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((proj, idx) => {
            const isSelected = inspected?.slug === proj.slug;
            return (
              <div
                key={proj.slug}
                className={cn(
                  "flex flex-col justify-between border bg-surface p-5 transition-colors",
                  isSelected ? "border-accent shadow-brutal-lime-sm" : "border-border hover:border-border-strong",
                )}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase text-subtle">
                    <span className="text-accent">
                      {String(idx + 1).padStart(2, "0")} · {proj.primaryCategory}
                    </span>
                    <span className="text-muted">{proj.period}</span>
                  </div>
                  <h4 className="mt-2 font-display text-lg font-bold uppercase text-foreground">
                    {proj.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{proj.tagline}</p>
                </div>

                <div className="mt-4 space-y-3 border-t border-border pt-3">
                  <div className="flex flex-wrap gap-1">
                    {proj.stack.slice(0, 4).map((t) => (
                      <span key={t} className="border border-border bg-canvas px-1.5 py-0.5 font-mono text-[10px] text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setInspected(isSelected ? null : proj)}
                      className="border border-border-strong bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      {isSelected ? "Close [×]" : "Inspect Spec →"}
                    </button>
                    {proj.links?.[0] && (
                      <a
                        href={proj.links[0].href}
                        target={proj.links[0].href.startsWith("http") ? "_blank" : undefined}
                        rel={proj.links[0].href.startsWith("http") ? "noreferrer noopener" : undefined}
                        className="font-mono text-[10px] uppercase text-accent hover:underline"
                      >
                        Repo ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {hasMore && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="border border-border-strong bg-surface px-6 py-2.5 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {showAll
              ? `Collapse Archive (Top ${INITIAL_VISIBLE_COUNT})`
              : `Expand All ${filtered.length} Verified Builds (+${filtered.length - INITIAL_VISIBLE_COUNT} More)`}
          </button>
        </div>
      )}
    </Section>
  );
}
