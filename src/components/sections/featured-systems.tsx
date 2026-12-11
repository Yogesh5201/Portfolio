"use client";

import { useState } from "react";
import { getFeaturedProjects } from "@/content";
import type { Project } from "@/content/types";
import { Tag } from "@/components/primitives";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Six Featured Systems rendered in exact sequential reading order (05 -> 06 -> 07 -> 08 -> 09 -> 10)
 * with aspect-accurate uncropped product imagery (`object-contain` matching natural ratios)
 * and distinct asymmetric exhibition layouts.
 */
export function FeaturedSystems({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy: (project: Project, indexNumber: number) => void;
}) {
  const featured = getFeaturedProjects();
  const bySlug = Object.fromEntries(featured.map((p) => [p.slug, p])) as Record<string, Project>;
  const aetherflow = bySlug["aetherflow"];
  const astrova = bySlug["astrova"];
  const nexusos = bySlug["nexusos"];
  const skillbridge = bySlug["skillbridge"];
  const devAi = bySlug["dev-ai"];
  const pragyam = bySlug["pragyam"];

  return (
    <div className="mt-16 border-t border-border pt-12 sm:mt-20 sm:pt-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            {"// "} Curated Additional Exhibition (05 — 10)
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-foreground sm:text-4xl">
            Six Additional Featured Production Systems
          </h3>
        </div>
        <span className="font-mono text-xs uppercase tracking-wider text-muted">
          DAG Engines · Mobile Computing · Web OS · Live Deployments
        </span>
      </div>

      <div className="space-y-8 lg:space-y-10">
        {/* 05: Full-width Kahn DAG / SSRF Security Automation Broadsheet */}
        {aetherflow && (
          <AetherFlowExhibition
            project={aetherflow}
            onOpen={() => onOpenCaseStudy(aetherflow, 5)}
          />
        )}

        {/* 06 (Left, 5 cols) + 07 (Right, 7 cols) — Exact sequential order preserved! */}
        <div className="grid gap-8 lg:grid-cols-12">
          {astrova && (
            <div className="min-w-0 lg:col-span-5">
              <AstrovaExhibition
                project={astrova}
                onOpen={() => onOpenCaseStudy(astrova, 6)}
              />
            </div>
          )}
          {nexusos && (
            <div className="min-w-0 lg:col-span-7">
              <NexusOSExhibition
                project={nexusos}
                onOpen={() => onOpenCaseStudy(nexusos, 7)}
              />
            </div>
          )}
        </div>

        {/* 08 (Left, 7 cols) + 09 (Right, 5 cols) — Exact sequential order preserved! */}
        <div className="grid gap-8 lg:grid-cols-12">
          {skillbridge && (
            <div className="min-w-0 lg:col-span-7">
              <SkillBridgeExhibition
                project={skillbridge}
                onOpen={() => onOpenCaseStudy(skillbridge, 8)}
              />
            </div>
          )}
          {devAi && (
            <div className="min-w-0 lg:col-span-5">
              <DevAIExhibition
                project={devAi}
                onOpen={() => onOpenCaseStudy(devAi, 9)}
              />
            </div>
          )}
        </div>

        {/* 10: Full-width PRAGYAM B2B Monorepo & Identity Isolation Exhibition */}
        {pragyam && (
          <PragyamExhibition
            project={pragyam}
            onOpen={() => onOpenCaseStudy(pragyam, 10)}
          />
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 *  Shared Compact Blocks
 * ========================================================================== */
function MiniDossier({
  project,
  accentText = "text-accent",
}: {
  project: Project;
  accentText?: string;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {project.problemSolved && (
        <div className="border border-border bg-[#070809]/90 p-3">
          <div className="font-mono text-[10px] uppercase tracking-widest text-subtle">Problem Solved</div>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">{project.problemSolved}</p>
        </div>
      )}
      {project.contribution && (
        <div className="border border-border bg-[#070809]/90 p-3">
          <div className={cn("font-mono text-[10px] uppercase tracking-widest", accentText)}>
            My Contribution
          </div>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">{project.contribution}</p>
        </div>
      )}
    </div>
  );
}

function FeaturedFooterActions({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onOpen}
          className="inline-flex items-center gap-2 border border-border-strong bg-elevated px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          <Icon name="file-text" width={13} height={13} />
          <span>Case Study</span>
        </button>

        {project.links?.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className={cn(
              "inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors",
              link.icon === "external"
                ? "border-accent bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
                : "border-border bg-[#070809] text-muted hover:border-accent hover:text-accent",
            )}
          >
            <Icon name={link.icon ?? "external"} width={12} height={12} />
            <span>{link.label}</span>
          </a>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-subtle">
        {project.period}
      </span>
    </div>
  );
}

/* ============================================================================
 *  05 // AetherFlow — Interactive Kahn Topological Sort & SSRF Firewall Panel
 * ========================================================================== */
const DAG_STAGES = [
  { id: "nl", code: "N0", title: "NL -> DAG Compiler", detail: "Gemini 2.5 Flash compiles natural-language prompt into draft-only React Flow v12 DAG nodes." },
  { id: "topo", code: "N1", title: "Kahn O(V+E) Engine", detail: "Validates acyclic topology, resolves {{node.output}} context bindings, and supports AbortController cancellation." },
  { id: "vault", code: "N2", title: "AES-256-GCM + SSRF", detail: "Decrypts secrets strictly at execution time and blocks loopback, RFC-1918, and cloud metadata SSRF targets." },
  { id: "dispatch", code: "N3", title: "Live vs Test Run", detail: "Separates Test Run simulations from confirmed Live executions (YouTube, GitHub, Telegram, Resend). 13/13 tests pass." },
] as const;

function AetherFlowExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [stageIdx, setStageIdx] = useState(1);
  const stage = DAG_STAGES[stageIdx] ?? DAG_STAGES[0];

  return (
    <article
      id={`project-${project.slug}`}
      className="scroll-mt-20 border-2 border-border-strong bg-surface p-6 transition-colors hover:border-accent sm:p-7"
    >
      <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex min-w-0 flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest">
              <span className="border border-accent bg-accent px-2 py-0.5 font-bold text-accent-foreground">
                05 {"//"} AUTOMATION
              </span>
              <span className="text-accent">{project.domainLabel}</span>
            </div>

            <div>
              <h4 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl">
                {project.name}
              </h4>
              <p className="mt-1 font-mono text-xs text-accent">{project.tagline}</p>
            </div>

            <p className="text-sm leading-relaxed text-muted">{project.description}</p>
            <MiniDossier project={project} accentText="text-accent" />

            <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Icon name="check" width={13} height={13} className="mt-0.5 shrink-0 text-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>
          </div>

          <FeaturedFooterActions project={project} onOpen={onOpen} />
        </div>

        <div className="flex min-w-0 flex-col justify-between border border-border bg-[#070809] p-5">
          <div>
            <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-accent">
              <span>REACT FLOW V12 {"//"} KAHN EXECUTION PIPELINE</span>
              <span>13/13 RUNNER TESTS</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {DAG_STAGES.map((node, i) => {
                const active = i === stageIdx;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setStageIdx(i)}
                    className={cn(
                      "border p-3.5 text-left transition-all",
                      active
                        ? "border-accent bg-accent/10 shadow-brutal-sm"
                        : "border-border bg-surface hover:border-border-strong",
                    )}
                  >
                    <div className="flex items-center justify-between font-mono text-[10px]">
                      <span className={active ? "font-bold text-accent" : "text-subtle"}>{node.code}</span>
                      <span className={cn("h-2 w-2", active ? "bg-accent" : "bg-border")} />
                    </div>
                    <div className="mt-1.5 font-mono text-xs font-semibold text-foreground">
                      {node.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border border-accent/40 bg-surface p-4">
            <div className="font-mono text-[10px] uppercase tracking-widest text-accent">
              INSPECTING NODE {stage.code} · {stage.title}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground/90">{stage.detail}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 *  06 // ASTROVA — Offline Vedic Astrology Mobile App + Real Portrait Screens
 * ========================================================================== */
function AstrovaExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const images = project.images ?? [];
  const [shotIdx, setShotIdx] = useState(0);
  const activeShot = images[shotIdx];

  return (
    <article
      id={`project-${project.slug}`}
      className="flex h-full min-w-0 flex-col justify-between scroll-mt-20 border-2 border-violet/45 bg-surface p-6 transition-colors hover:border-violet"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest">
          <span className="border border-violet bg-violet px-2 py-0.5 font-bold text-white">
            06 {"//"} MOBILE ENGINE
          </span>
          <span className="text-violet">621 CONTRACT ASSERTIONS</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_175px] sm:items-start">
          <div className="min-w-0 space-y-2.5">
            <h4 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground">
              {project.name}
            </h4>
            <p className="font-mono text-xs text-violet">{project.tagline}</p>
            <p className="text-xs leading-relaxed text-muted">{project.description}</p>
          </div>

          {activeShot && (
            <div className="mx-auto w-full max-w-[175px] border border-violet/45 bg-[#070809] p-2">
              <div className="flex justify-center bg-[#060708]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  className="h-60 w-auto object-contain"
                />
              </div>
              {images.length > 1 && (
                <div className="mt-2 grid grid-cols-3 gap-1">
                  {images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setShotIdx(i)}
                      className={cn(
                        "border py-1 font-mono text-[9px] uppercase transition-colors",
                        i === shotIdx
                          ? "border-violet bg-violet font-bold text-white"
                          : "border-border bg-surface text-muted hover:text-foreground",
                      )}
                    >
                      0{i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <MiniDossier project={project} accentText="text-violet" />

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech} tone={tech === "Swiss Ephemeris" || tech === "FastAPI" ? "violet" : "neutral"}>
              {tech}
            </Tag>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <FeaturedFooterActions project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

/* ============================================================================
 *  07 // NEXUSOS — Desktop Operating System Theater (Aspect-True 1.8:1 Uncropped)
 * ========================================================================== */
const NEXUS_TABS = ["Desktop OS", "Code Studio", "AI Copilot", "Multitasking"] as const;

function NexusOSExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const images = project.images ?? [];
  const [tabIdx, setTabIdx] = useState(0);
  const activeImg = images[tabIdx];

  return (
    <article
      id={`project-${project.slug}`}
      className="flex h-full min-w-0 flex-col justify-between scroll-mt-20 border-2 border-blue/45 bg-surface shadow-brutal transition-colors hover:border-blue"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-blue/30 bg-[#070809] px-5 py-3">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest">
            <span className="border border-blue bg-blue px-2 py-0.5 font-bold text-white">
              07 {"//"} DESKTOP OS
            </span>
            <span className="text-blue">WEB + ELECTRON 31.7</span>
          </div>

          <div className="flex flex-wrap gap-1 font-mono text-[10px] uppercase">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setTabIdx(i)}
                className={cn(
                  "border px-2 py-1 transition-colors",
                  i === tabIdx
                    ? "border-blue bg-blue font-bold text-white"
                    : "border-border bg-surface text-muted hover:text-foreground",
                )}
              >
                {NEXUS_TABS[i] ?? `View ${i + 1}`}
              </button>
            ))}
          </div>
        </div>

        {/* Full uncropped 16:9 / 1.8:1 product screen bezel */}
        {activeImg && (
          <div className="border-b border-border bg-[#04060A] p-3 sm:p-4">
            <div className="aspect-[16/9] w-full overflow-hidden border border-blue/35 bg-[#04060A]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImg.src}
                alt={activeImg.alt}
                className="h-full w-full object-contain"
              />
            </div>
            {activeImg.caption && (
              <div className="mt-2 font-mono text-[10px] text-muted">{activeImg.caption}</div>
            )}
          </div>
        )}

        <div className="space-y-4 p-6">
          <div>
            <h4 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground">
              {project.name}
            </h4>
            <p className="mt-1 font-mono text-xs text-blue">{project.tagline}</p>
          </div>

          <MiniDossier project={project} accentText="text-blue" />

          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <Tag key={tech} tone={tech === "Electron" || tech === "Three.js" || tech === "Monaco Editor" ? "blue" : "neutral"}>
                {tech}
              </Tag>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <FeaturedFooterActions project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

/* ============================================================================
 *  08 // SkillBridge — Production WebRTC Platform (Aspect-True 16:10 Uncropped)
 * ========================================================================== */
function SkillBridgeExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const images = project.images ?? [];
  const [viewIdx, setViewIdx] = useState(0);
  const activeImg = images[viewIdx];

  return (
    <article
      id={`project-${project.slug}`}
      className="flex h-full min-w-0 flex-col justify-between scroll-mt-20 border-2 border-border-strong bg-surface p-6 transition-colors hover:border-accent"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest">
          <span className="border border-accent bg-accent px-2 py-0.5 font-bold text-accent-foreground">
            08 {"//"} LIVE WEBRTC PLATFORM
          </span>
          <span className="text-accent">SOCKET.IO + LIVEKIT SFU</span>
        </div>

        <div>
          <h4 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground">
            {project.name}
          </h4>
          <p className="mt-1 font-mono text-xs text-accent">{project.tagline}</p>
        </div>

        {/* Aspect-accurate 16:10 container -> zero bottom/top UI cropping */}
        {activeImg && (
          <div className="border border-border bg-[#060708] p-2.5">
            <div className="flex items-center justify-between border-b border-border pb-2 font-mono text-[10px] text-subtle">
              <span className="truncate">{activeImg.caption}</span>
              <div className="flex shrink-0 gap-1">
                {images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setViewIdx(i)}
                    className={cn(
                      "border px-2.5 py-0.5 uppercase transition-colors",
                      i === viewIdx
                        ? "border-accent bg-accent font-bold text-accent-foreground"
                        : "border-border bg-surface text-muted",
                    )}
                  >
                    {i === 0 ? "Landing" : "Explore"}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 aspect-[16/10] w-full overflow-hidden bg-[#060708]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImg.src}
                alt={activeImg.alt}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        )}

        <MiniDossier project={project} accentText="text-accent" />

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech} tone={tech === "LiveKit" || tech === "Socket.IO" ? "accent" : "neutral"}>
              {tech}
            </Tag>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <FeaturedFooterActions project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

/* ============================================================================
 *  09 // Dev.AI — Browser IDE & Gemini AI Code Assistant Showcase
 * ========================================================================== */
function DevAIExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [inspectMode, setInspectMode] = useState<"editor" | "explain">("editor");

  return (
    <article
      id={`project-${project.slug}`}
      className="flex h-full min-w-0 flex-col justify-between scroll-mt-20 border-2 border-border-strong bg-surface p-6 transition-colors hover:border-blue"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-widest">
          <span className="border border-blue bg-blue px-2 py-0.5 font-bold text-white">
            09 {"//"} BROWSER IDE
          </span>
          <span className="text-accent">LIVE ON NETLIFY</span>
        </div>

        <div>
          <h4 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground">
            {project.name}
          </h4>
          <p className="mt-1 font-mono text-xs text-blue">{project.tagline}</p>
        </div>

        <p className="text-xs leading-relaxed text-muted sm:text-sm">{project.description}</p>

        <div className="border border-blue/35 bg-[#05060A]">
          <div className="flex items-center justify-between border-b border-border bg-[#070809] px-3 py-1.5 font-mono text-[10px]">
            <span className="text-muted">solution.ts · 20+ LANGUAGES</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setInspectMode("editor")}
                className={cn(
                  "border px-2 py-0.5 uppercase",
                  inspectMode === "editor"
                    ? "border-blue bg-blue font-bold text-white"
                    : "border-border text-subtle",
                )}
              >
                Code Workspace
              </button>
              <button
                type="button"
                onClick={() => setInspectMode("explain")}
                className={cn(
                  "border px-2 py-0.5 uppercase",
                  inspectMode === "explain"
                    ? "border-accent bg-accent font-bold text-accent-foreground"
                    : "border-border text-subtle",
                )}
              >
                Gemini Copilot
              </button>
            </div>
          </div>

          <pre className="overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed text-foreground/90">
            {inspectMode === "editor"
              ? `// Dev.AI Multi-Language Workspace\nconst analyze = async (code: string, lang: string) => {\n  return fetch("/api/gemini/diagnose", {\n    method: "POST",\n    body: JSON.stringify({ code, lang }),\n  });\n};`
              : `GEM_ASSISTANT > Diagnostics ready:\n• Detects edge-case null reference before execution\n• Explains O(n log n) refactor inline inside editor\n• Zero context switch via live Express + Gemini backend`}
          </pre>
        </div>

        <MiniDossier project={project} accentText="text-blue" />

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <Tag key={tech} tone={tech === "Monaco Editor" || tech === "Gemini API" ? "blue" : "neutral"}>
              {tech}
            </Tag>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <FeaturedFooterActions project={project} onOpen={onOpen} />
      </div>
    </article>
  );
}

/* ============================================================================
 *  10 // PRAGYAM — Confidential B2B Monorepo & Identity Isolation Exhibition
 * ========================================================================== */
function PragyamExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const images = project.images ?? [];
  const splashImg = images[0];
  const iconImg = images[1];
  const [roleView, setRoleView] = useState<"buyer" | "admin">("buyer");

  return (
    <article
      id={`project-${project.slug}`}
      className="scroll-mt-20 border-2 border-violet/45 bg-surface p-6 transition-colors hover:border-violet sm:p-7"
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex min-w-0 flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-widest">
              <span className="border border-violet bg-violet px-2 py-0.5 font-bold text-white">
                10 {"//"} B2B MONOREPO
              </span>
              <span className="text-violet">12 CONFIDENTIALITY TESTS</span>
            </div>

            <div className="flex items-center gap-4">
              {iconImg && (
                <div className="shrink-0 border border-violet/45 bg-[#070809] p-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={iconImg.src} alt={iconImg.alt} className="h-12 w-12 object-contain" />
                </div>
              )}
              <div className="min-w-0">
                <h4 className="font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl">
                  {project.name}
                </h4>
                <p className="mt-1 font-mono text-xs text-violet">{project.tagline}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted">{project.description}</p>
            <MiniDossier project={project} accentText="text-violet" />

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech} tone={tech === "PostgreSQL" || tech === "Redis" || tech === "Expo" ? "violet" : "neutral"}>
                  {tech}
                </Tag>
              ))}
            </div>
          </div>

          <FeaturedFooterActions project={project} onOpen={onOpen} />
        </div>

        {/* Right: Readable Portrait App Splash + Live DTO Role Sanitization Guard */}
        <div className="grid gap-4 border border-violet/35 bg-[#070809] p-4 sm:grid-cols-[150px_1fr] sm:items-center">
          {splashImg && (
            <div className="mx-auto flex justify-center border border-border bg-[#060708] p-1.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={splashImg.src}
                alt={splashImg.alt}
                className="h-52 w-auto object-contain"
              />
            </div>
          )}

          <div className="flex min-w-0 flex-col justify-between gap-4">
            <div>
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px]">
                <span className="uppercase text-violet">ABSOLUTE INTERMEDIARY DTO GUARD</span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setRoleView("buyer")}
                    className={cn(
                      "border px-2 py-0.5 uppercase",
                      roleView === "buyer" ? "border-violet bg-violet font-bold text-white" : "border-border text-subtle",
                    )}
                  >
                    Buyer Token
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleView("admin")}
                    className={cn(
                      "border px-2 py-0.5 uppercase",
                      roleView === "admin" ? "border-accent bg-accent font-bold text-accent-foreground" : "border-border text-subtle",
                    )}
                  >
                    Super Admin
                  </button>
                </div>
              </div>

              <div className="border border-border bg-surface p-3.5 font-mono text-[11px] leading-relaxed text-foreground/90">
                {roleView === "buyer" ? (
                  <div>
                    <span className="text-violet">DTO RESPONSE:</span> lot_code: &quot;PRG-1025&quot; · grade: &quot;1121 Basmati&quot; · mill_identity: <span className="text-accent">[REDACTED BY API &amp; PDF GUARD]</span>
                  </div>
                ) : (
                  <div>
                    <span className="text-accent">ADMIN CONTROL:</span> Full mill &amp; buyer identity clearance unlocked strictly for Super Admin audit with PostgreSQL + Redis event logging.
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-[11px] text-muted">
              <div>• apps/web: Next.js 14 Portal &amp; Admin Workbench</div>
              <div>• apps/api: Express + PostgreSQL 16 + Prisma + Redis</div>
              <div>• apps/mobile: React Native / Expo Android &amp; iOS</div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
