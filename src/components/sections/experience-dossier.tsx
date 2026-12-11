"use client";

import { useEffect, useState } from "react";
import {
  site,
  socials,
  experience,
  education,
  awards,
  certifications,
  sortedTimeline,
  projects,
  skills,
  bio,
} from "@/content";
import { Section, Tag } from "@/components/primitives";
import { Icon } from "@/components/icons";
import { formatDate, cn } from "@/lib/utils";

export function ExperienceDossier({ index }: { index?: string }) {
  const [view, setView] = useState<"dossier" | "resume">("dossier");
  const [focusTrack, setFocusTrack] = useState<"all" | "fullstack" | "ai">("all");
  const [expandedExp, setExpandedExp] = useState<string>(experience[0]?.id ?? "");
  const [copiedMd, setCopiedMd] = useState(false);

  useEffect(() => {
    const onOpenResume = () => setView("resume");
    window.addEventListener("open-interactive-resume", onOpenResume);
    return () => window.removeEventListener("open-interactive-resume", onOpenResume);
  }, []);

  const timelineEvents = sortedTimeline();

  const resumeProjects = projects.filter((p) => {
    if (focusTrack === "fullstack") {
      return ["mednexus", "trucklogic", "skillbridge", "pragyam", "nexusos"].includes(p.slug);
    }
    if (focusTrack === "ai") {
      return ["mednexus", "atlas-ai", "aura", "astrova", "aetherflow"].includes(p.slug);
    }
    return ["mednexus", "aura", "trucklogic", "atlas-ai", "skillbridge", "astrova"].includes(p.slug);
  });

  const copyMarkdownResume = () => {
    const md = [
      `# ${site.name} — ${site.role}`,
      `Email: ${site.email} | GitHub: github.com/Yogesh5201 | LeetCode: Yogesh_Kumar697`,
      ``,
      `## Experience`,
      ...experience.map(
        (e) => `- **${e.role} @ ${e.organization}** (${e.start}–${e.end ?? "Present"}): ${e.summary}`,
      ),
      ``,
      `## Education`,
      ...education.map(
        (ed) => `- **${ed.credential}** — ${ed.institution} (${ed.start}–${ed.end}) | ${ed.score}`,
      ),
      ``,
      `## Selected Engineering Systems`,
      ...resumeProjects.map((p) => `- **${p.name}**: ${p.tagline} [${p.stack.join(", ")}]`),
      ``,
      `## Achievements & Certifications`,
      ...awards.map((a) => `- ${a.title} (${a.issuer})`),
      ...certifications.map((c) => `- ${c.title} (${c.issuer})`),
    ].join("\n");

    navigator.clipboard?.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 1800);
  };

  return (
    <Section
      id="experience"
      index={index}
      eyebrow="Experience, Education & Interactive Resume"
      title="Engineering Dossier & Credentials"
      description="Venture leadership at YOTAVIX, B.E. CSE academic record at Chitkara University (2024–2028), competitive programming highlights, and an interactive printable resume view."
      actions={
        <div className="no-print flex flex-wrap items-center gap-2">
          <div className="flex border border-border bg-surface font-mono text-[11px] uppercase">
            <button
              type="button"
              onClick={() => setView("dossier")}
              className={cn(
                "px-3.5 py-2 transition-colors",
                view === "dossier"
                  ? "bg-accent font-semibold text-accent-foreground"
                  : "text-muted hover:text-foreground",
              )}
            >
              Dossier View
            </button>
            <button
              type="button"
              onClick={() => setView("resume")}
              className={cn(
                "border-l border-border px-3.5 py-2 transition-colors",
                view === "resume"
                  ? "bg-accent font-semibold text-accent-foreground"
                  : "text-muted hover:text-foreground",
              )}
            >
              Interactive Resume
            </button>
          </div>
        </div>
      }
    >
      {view === "dossier" ? (
        <div className="space-y-10">
          {/* Upper Split (items-start prevents any blank vertical void!) */}
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between border-b border-border pb-2 font-mono text-[11px] uppercase tracking-widest text-accent">
                <span>Venture &amp; Leadership Experience</span>
                <span>{experience.length} Verified Roles</span>
              </div>

              {experience.map((item) => {
                const isOpen = expandedExp === item.id;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "border bg-surface transition-colors",
                      item.kind === "venture" ? "border-accent/60" : "border-border",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedExp(isOpen ? "" : item.id)}
                      aria-expanded={isOpen}
                      className="flex w-full flex-col gap-2 p-5 text-left sm:flex-row sm:items-start sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
                          <span
                            className={cn(
                              "px-1.5 py-0.5 font-semibold",
                              item.kind === "venture"
                                ? "bg-accent text-accent-foreground"
                                : "border border-border bg-canvas text-muted",
                            )}
                          >
                            {item.kind}
                          </span>
                          <span className="text-muted">{item.organization}</span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-bold uppercase text-foreground">
                          {item.role}
                        </h3>
                        {!isOpen && (
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.summary}</p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted sm:pt-1">
                        <span>
                          {item.start} — {item.end ?? "Present"}
                        </span>
                        <Icon
                          name="chevron-down"
                          width={15}
                          height={15}
                          className={cn("transition-transform", isOpen && "rotate-180 text-accent")}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-border bg-canvas/70 p-5">
                        <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
                        <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-foreground/90">
                          {item.highlights.map((h) => (
                            <li key={h} className="flex gap-2">
                              <span className="font-mono text-accent">{">"}</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                        {item.stack && (
                          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3.5">
                            {item.stack.map((tech) => (
                              <Tag key={tech} tone={item.kind === "venture" ? "accent" : "neutral"}>
                                {tech}
                              </Tag>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Engineering Thesis moved directly beneath Experience when column balance suits */}
              <div className="border border-border bg-surface p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {"// ENGINEERING THESIS"}
                </p>
                <div className="mt-2.5 space-y-2.5 text-xs leading-relaxed text-muted sm:text-sm">
                  {bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Academic Foundation Column */}
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="border border-border-strong bg-surface p-6 shadow-brutal-lime-sm">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-accent">
                    <span>{"// ACADEMIC FOUNDATION"}</span>
                    <span>
                      {edu.start}–{edu.end}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold uppercase">{edu.institution}</h3>
                  <p className="mt-1 text-sm text-foreground">{edu.credential}</p>
                  {edu.score && (
                    <div className="mt-3 inline-block border border-accent bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent">
                      {edu.score}
                    </div>
                  )}

                  {edu.highlights && (
                    <ul className="mt-4 space-y-2 text-xs text-muted">
                      {edu.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="font-mono text-accent">{">"}</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {edu.coursework && (
                    <div className="mt-5 border-t border-border pt-4">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
                        Core Coursework
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {edu.coursework.map((cw) => (
                          <Tag key={cw}>{cw}</Tag>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Middle Balanced Pair: Technical Achievements + Engineering Timeline */}
          <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
            <div className="border border-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Icon name="trophy" width={15} height={15} />
                <span>Technical Achievements ({awards.length})</span>
              </div>
              <ul className="space-y-3">
                {awards.map((a) => (
                  <li key={a.id} className="border-b border-border pb-3 last:border-b-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-sm font-bold uppercase text-foreground">{a.title}</h4>
                      {a.date && <span className="font-mono text-[10px] text-muted">{formatDate(a.date)}</span>}
                    </div>
                    <p className="font-mono text-[11px] text-blue">{a.issuer}</p>
                    {a.description && <p className="mt-1 text-xs leading-relaxed text-muted">{a.description}</p>}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Icon name="activity" width={15} height={15} />
                <span>Engineering Timeline ({timelineEvents.length})</span>
              </div>
              <ol className="relative space-y-4 border-l border-border pl-4">
                {timelineEvents.map((evt) => (
                  <li key={evt.id} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2 w-2 bg-accent" aria-hidden="true" />
                    <span className="font-mono text-[10px] uppercase text-muted">{formatDate(evt.date)}</span>
                    <h4 className="text-xs font-bold uppercase text-foreground">{evt.title}</h4>
                    {evt.description && <p className="mt-1 text-xs leading-relaxed text-muted">{evt.description}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Full-width Verified Certifications Matrix (eliminates vertical card inflation) */}
          <div className="border border-border bg-surface p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <Icon name="certificate" width={15} height={15} />
                <span>Verified Certifications ({certifications.length})</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Coursera · Credly · Industry Track
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((c) => (
                <div key={c.id} className="flex flex-col justify-between border border-border bg-canvas p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-semibold leading-snug text-foreground">{c.title}</h4>
                    {c.credentialUrl && (
                      <a
                        href={c.credentialUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Verify ${c.title}`}
                        className="shrink-0 border border-accent/50 bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                        Verify ↗
                      </a>
                    )}
                  </div>
                  <p className="mt-2 font-mono text-[10px] text-muted">
                    {c.issuer}
                    {c.date ? ` · ${formatDate(c.date)}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* INTERACTIVE RESUME VIEW (High contrast, balanced desktop columns, compact mobile) */
        <div className="border border-border-strong bg-surface">
          <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-border bg-canvas px-5 py-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
              <span className="text-muted">Tailor Focus:</span>
              {(
                [
                  { id: "all", label: "Balanced Systems" },
                  { id: "fullstack", label: "Full-Stack Focus" },
                  { id: "ai", label: "AI / ML Focus" },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setFocusTrack(preset.id)}
                  className={cn(
                    "border px-2.5 py-1 transition-colors",
                    focusTrack === preset.id
                      ? "border-accent bg-accent font-semibold text-accent-foreground"
                      : "border-border bg-surface text-muted hover:text-foreground",
                  )}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={copyMarkdownResume}
                className="inline-flex items-center gap-1.5 border border-border bg-surface px-3 py-1.5 font-mono text-[11px] uppercase text-foreground hover:border-accent hover:text-accent"
              >
                <Icon name={copiedMd ? "check" : "copy"} width={13} height={13} />
                {copiedMd ? "Copied Markdown" : "Copy MD"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="brutal-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px]"
              >
                <Icon name="printer" width={13} height={13} />
                Print / Save PDF
              </button>
            </div>
          </div>

          <div className="mx-auto max-w-5xl p-6 sm:p-8 print:p-0">
            <header className="border-b-2 border-foreground pb-4">
              <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                {site.name}
              </h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-accent print:text-black">
                {site.role} · Co-Founder @ YOTAVIX
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-foreground/85 print:text-black">
                <span>{site.email}</span>
                {socials
                  .filter((s) => s.icon !== "mail")
                  .map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer noopener" className="hover:text-accent">
                      {s.label}: {s.handle}
                    </a>
                  ))}
              </div>
            </header>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {/* Left CV Column */}
              <div className="space-y-5">
                <section>
                  <h4 className="border-b border-border pb-1 font-mono text-xs font-bold uppercase tracking-widest text-accent print:text-black">
                    Education
                  </h4>
                  {education.map((ed) => (
                    <div key={ed.id} className="mt-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <strong className="text-sm text-foreground print:text-black">{ed.institution}</strong>
                        <span className="font-mono text-xs text-muted">
                          {ed.start} – {ed.end}
                        </span>
                      </div>
                      <p className="text-xs text-foreground/90 print:text-black">{ed.credential}</p>
                      <p className="mt-1 text-xs text-muted print:text-black">
                        {ed.score} · {ed.coursework?.join(", ")}
                      </p>
                    </div>
                  ))}
                </section>

                <section>
                  <h4 className="border-b border-border pb-1 font-mono text-xs font-bold uppercase tracking-widest text-accent print:text-black">
                    Experience &amp; Leadership
                  </h4>
                  <div className="mt-3 space-y-3.5">
                    {experience.map((ex) => (
                      <div key={ex.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <strong className="text-xs text-foreground sm:text-sm print:text-black">
                            {ex.role} — {ex.organization}
                          </strong>
                          <span className="font-mono text-xs text-muted">
                            {ex.start} – {ex.end ?? "Present"}
                          </span>
                        </div>
                        <ul className="mt-1 list-disc space-y-1 pl-4 text-xs text-muted print:text-black">
                          {ex.highlights.slice(0, 2).map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="border-b border-border pb-1 font-mono text-xs font-bold uppercase tracking-widest text-accent print:text-black">
                    Achievements &amp; Certifications
                  </h4>
                  <ul className="mt-2.5 list-disc space-y-1 pl-4 text-xs text-muted print:text-black">
                    {awards.slice(0, 4).map((a) => (
                      <li key={a.id}>
                        <strong className="text-foreground/90 print:text-black">{a.title}</strong> — {a.issuer}
                      </li>
                    ))}
                    {certifications.slice(0, 4).map((c) => (
                      <li key={c.id}>
                        <strong className="text-foreground/90 print:text-black">{c.title}</strong> — {c.issuer}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Right CV Column */}
              <div className="space-y-5">
                <section>
                  <h4 className="border-b border-border pb-1 font-mono text-xs font-bold uppercase tracking-widest text-accent print:text-black">
                    Selected Systems ({focusTrack.toUpperCase()})
                  </h4>
                  <div className="mt-3 space-y-3">
                    {resumeProjects.map((p) => (
                      <div key={p.slug}>
                        <div className="flex flex-wrap items-baseline justify-between gap-1">
                          <strong className="text-xs text-foreground sm:text-sm print:text-black">
                            {p.name}
                          </strong>
                          <span className="font-mono text-[10px] text-muted">{p.stack.slice(0, 4).join(" · ")}</span>
                        </div>
                        <p className="text-xs text-foreground/85 print:text-black">{p.tagline}</p>
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-muted print:text-black">
                          {p.highlights.slice(0, 1).map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="border-b border-border pb-1 font-mono text-xs font-bold uppercase tracking-widest text-accent print:text-black">
                    Technical Stack
                  </h4>
                  <div className="mt-2.5 space-y-1.5 text-xs">
                    {skills.map((cat) => (
                      <p key={cat.id} className="text-muted print:text-black">
                        <strong className="font-mono uppercase text-foreground print:text-black">{cat.label}:</strong>{" "}
                        {cat.items.join(", ")}
                      </p>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
