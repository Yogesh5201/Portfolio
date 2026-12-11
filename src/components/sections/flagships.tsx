"use client";

import { useState } from "react";
import { getFlagshipProjects } from "@/content";
import type { Project } from "@/content/types";
import { Tag } from "@/components/primitives";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Exhibition Showcase for the 4 Flagship Architectures (01–04).
 * Every flagship uses a distinct compositional geometry, background surface,
 * domain-native interactive engineering instrument, explicit Problem Solved +
 * Engineering Contribution breakdown, and modal Case Study trigger.
 */
export function FlagshipShowcase({
  onOpenCaseStudy,
}: {
  onOpenCaseStudy: (project: Project, indexNumber: number) => void;
}) {
  const flagships = getFlagshipProjects();
  const bySlug = Object.fromEntries(flagships.map((p) => [p.slug, p])) as Record<string, Project>;
  const mednexus = bySlug["mednexus"];
  const aura = bySlug["aura"];
  const trucklogic = bySlug["trucklogic"];
  const atlasAi = bySlug["atlas-ai"];

  return (
    <div className="space-y-12 lg:space-y-16">
      {mednexus && (
        <MedNexusExhibition
          project={mednexus}
          onOpen={() => onOpenCaseStudy(mednexus, 1)}
        />
      )}
      {aura && (
        <AuraExhibition
          project={aura}
          onOpen={() => onOpenCaseStudy(aura, 2)}
        />
      )}
      {trucklogic && (
        <TruckLogicExhibition
          project={trucklogic}
          onOpen={() => onOpenCaseStudy(trucklogic, 3)}
        />
      )}
      {atlasAi && (
        <AtlasAIExhibition
          project={atlasAi}
          onOpen={() => onOpenCaseStudy(atlasAi, 4)}
        />
      )}
    </div>
  );
}

/* ============================================================================
 *  Shared Compact Block for Problem / Contribution / Actions
 * ========================================================================== */
function ProblemContributionRow({
  project,
  accentClass = "text-accent",
  dotClass = "bg-accent",
}: {
  project: Project;
  accentClass?: string;
  dotClass?: string;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {project.problemSolved && (
        <div className="border border-border bg-[#070809]/85 p-4">
          <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
            <span className="h-1.5 w-1.5 bg-muted" aria-hidden="true" />
            <span>Problem Solved</span>
          </div>
          <p className="text-xs leading-relaxed text-foreground/90">{project.problemSolved}</p>
        </div>
      )}
      {project.contribution && (
        <div className="border border-border bg-[#070809]/85 p-4">
          <div className={cn("mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]", accentClass)}>
            <span className={cn("h-1.5 w-1.5", dotClass)} aria-hidden="true" />
            <span>My Engineering Contribution</span>
          </div>
          <p className="text-xs leading-relaxed text-foreground/90">{project.contribution}</p>
        </div>
      )}
    </div>
  );
}

function FlagshipActionRow({
  project,
  onOpen,
  accentStyle = "lime",
}: {
  project: Project;
  onOpen: () => void;
  accentStyle?: "lime" | "blue" | "violet";
}) {
  const btnTone = {
    lime: "border-accent bg-accent text-accent-foreground hover:bg-accent/90",
    blue: "border-blue bg-blue text-white hover:bg-blue/90",
    violet: "border-violet bg-violet text-white hover:bg-violet/90",
  }[accentStyle];

  return (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <button
        type="button"
        onClick={onOpen}
        className={cn(
          "inline-flex items-center gap-2 border px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider transition-colors shadow-brutal-sm",
          btnTone,
        )}
      >
        <Icon name="file-text" width={14} height={14} />
        <span>Open Full Case Study</span>
        <Icon name="arrow-right" width={13} height={13} />
      </button>

      {project.links?.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 border border-border-strong bg-[#070809] px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          <Icon name={link.icon ?? "github"} width={14} height={14} />
          <span>{link.label}</span>
          <Icon name="arrow-up-right" width={12} height={12} />
        </a>
      ))}
    </div>
  );
}

/* ============================================================================
 *  01 // MEDNEXUS — Clinical Telemetry & 11-System 3D Anatomy Exhibition
 *  Compositional identity: Inverted interactive anatomy console on left,
 *  deep clinical telemetry backdrop (#070B12) + editorial case brief on right.
 * ========================================================================== */
const MEDNEXUS_SYSTEMS = [
  { id: "cardiovascular", name: "Cardiovascular", parts: 65, color: "#c8283a", layer: "L3", route: "/anatomy?part=heart", note: "Heart, aortic arch & great vessels (~5 L/min systemic circulation)." },
  { id: "nervous", name: "Nervous & Senses", parts: 159, color: "#e3c16f", layer: "L3", route: "/anatomy?part=brain", note: "Brain, optic pathways, ventricular system & cranial nerves." },
  { id: "muscular", name: "Muscular", parts: 443, color: "#b8404a", layer: "L1", route: "/anatomy?part=deltoid", note: "Skeletal muscles, tendons, aponeuroses & joint ligaments." },
  { id: "skeletal", name: "Skeletal", parts: 256, color: "#e8dcc4", layer: "L2", route: "/anatomy?part=sternum", note: "256 discrete osseous/cartilage mesh parts mapped to .glb assets." },
  { id: "respiratory", name: "Respiratory", parts: 9, color: "#e58f9c", layer: "L3", route: "/anatomy?part=trachea", note: "Airways, bronchi & alveolar gas-exchange structures." },
  { id: "digestive", name: "Digestive", parts: 46, color: "#c98a4b", layer: "L3", route: "/anatomy?part=liver", note: "GI tract, liver, gallbladder, pancreas & hepatic portal bed." },
] as const;

function MedNexusExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [selectedSys, setSelectedSys] = useState<(typeof MEDNEXUS_SYSTEMS)[number]>(MEDNEXUS_SYSTEMS[0]);
  const [audienceMode, setAudienceMode] = useState<"patient" | "clinician">("clinician");
  const [safetyScenario, setSafetyScenario] = useState<"redflag" | "lab">("redflag");

  return (
    <article
      id={`project-${project.slug}`}
      className="group relative scroll-mt-20 overflow-hidden border-2 border-border-strong bg-surface shadow-brutal transition-colors hover:border-accent"
    >
      {/* Subtle blueprint CAD overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 tech-grid-dense opacity-35"
      />

      {/* Asymmetric Clinical Header Band */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[#070809]/95 px-5 py-3.5 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
          <span className="border border-accent bg-accent px-2.5 py-0.5 font-bold text-accent-foreground">
            EXHIBITION 01
          </span>
          <span className="text-foreground">{project.domainLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span>1,065 MESHES · 11 SYSTEMS</span>
          <span className="text-border-strong">|</span>
          <span className="text-accent">44/44 BACKEND TESTS</span>
        </div>
      </div>

      {/* Inverted Split: Left = Interactive Anatomy + Triage Console (0.95fr), Right = Case Narrative (1.05fr) */}
      <div className="relative z-10 grid lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left: Interactive Anatomical Catalog & Clinical Layer Simulator */}
        <div className="min-w-0 border-b border-border bg-[#070809]/90 p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent">
                CATALOG.JSON {"//"} 1,065 PARTS · 573 CONCEPTS · 19 GLBs
              </div>
              <div className="mt-0.5 font-display text-sm font-bold uppercase text-foreground">
                Anatomical System &amp; Safety Gate Inspector
              </div>
            </div>
            <div className="inline-flex border border-border bg-[#070809] font-mono text-[10px] uppercase">
              <button
                type="button"
                onClick={() => setAudienceMode("patient")}
                className={cn(
                  "px-2.5 py-1 transition-colors",
                  audienceMode === "patient" ? "bg-accent font-bold text-accent-foreground" : "text-muted hover:text-foreground",
                )}
              >
                Patient View
              </button>
              <button
                type="button"
                onClick={() => setAudienceMode("clinician")}
                className={cn(
                  "px-2.5 py-1 transition-colors",
                  audienceMode === "clinician" ? "bg-accent font-bold text-accent-foreground" : "text-muted hover:text-foreground",
                )}
              >
                Doctor SOAP
              </button>
            </div>
          </div>

          {/* Anatomical SVG Wireframe + System Telemetry */}
          <div className="grid gap-4 border border-border-strong bg-[#060708] p-4 sm:grid-cols-[148px_1fr]">
            <div className="relative flex flex-col items-center justify-center border border-border bg-[#0A0C0F] p-3">
              <svg
                viewBox="0 0 120 200"
                className="h-44 w-28"
                role="img"
                aria-label={`Anatomical focus schematic for ${selectedSys.name}`}
              >
                <defs>
                  <linearGradient id="medScan" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#C6FF00" stopOpacity="0.06" />
                    <stop offset="50%" stopColor="#C6FF00" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#C6FF00" stopOpacity="0.06" />
                  </linearGradient>
                </defs>
                {/* Clinical coordinate grid */}
                <line x1="60" y1="8" x2="60" y2="192" stroke="#22262E" strokeDasharray="3 3" />
                <line x1="15" y1="62" x2="105" y2="62" stroke="#22262E" strokeDasharray="3 3" />
                <line x1="15" y1="112" x2="105" y2="112" stroke="#22262E" strokeDasharray="3 3" />
                {/* Human clinical envelope wireframe */}
                <circle cx="60" cy="24" r="12" fill="none" stroke="#475569" strokeWidth="1.4" />
                <path
                  d="M42 42 L78 42 L88 68 L84 114 L75 114 L73 178 L63 178 L60 122 L57 178 L47 178 L45 114 L36 114 L32 68 Z"
                  fill="url(#medScan)"
                  stroke="#64748B"
                  strokeWidth="1.3"
                />
                {/* Highlighted active physiological region */}
                {selectedSys.id === "nervous" && (
                  <g>
                    <circle cx="60" cy="24" r="8" fill={selectedSys.color} fillOpacity="0.85" />
                    <line x1="60" y1="32" x2="60" y2="108" stroke={selectedSys.color} strokeWidth="2.5" />
                  </g>
                )}
                {selectedSys.id === "cardiovascular" && (
                  <g>
                    <ellipse cx="64" cy="64" rx="10" ry="12" fill={selectedSys.color} fillOpacity="0.9" />
                    <path d="M60 52 L60 112 M44 62 L76 62" stroke={selectedSys.color} strokeWidth="2" />
                  </g>
                )}
                {selectedSys.id === "respiratory" && (
                  <g>
                    <path d="M60 40 L60 56" stroke={selectedSys.color} strokeWidth="3" />
                    <ellipse cx="49" cy="64" rx="9" ry="15" fill={selectedSys.color} fillOpacity="0.75" />
                    <ellipse cx="71" cy="64" rx="9" ry="15" fill={selectedSys.color} fillOpacity="0.75" />
                  </g>
                )}
                {selectedSys.id === "digestive" && (
                  <rect x="46" y="78" width="28" height="28" rx="6" fill={selectedSys.color} fillOpacity="0.8" />
                )}
                {selectedSys.id === "muscular" && (
                  <path
                    d="M37 48 L47 48 L47 92 L37 92 Z M73 48 L83 48 L83 92 L73 92 Z M47 118 L57 118 L55 168 L47 168 Z M63 118 L73 118 L73 168 L65 168 Z"
                    fill={selectedSys.color}
                    fillOpacity="0.7"
                  />
                )}
                {selectedSys.id === "skeletal" && (
                  <g stroke={selectedSys.color} strokeWidth="2.5">
                    <line x1="60" y1="38" x2="60" y2="112" />
                    <line x1="42" y1="54" x2="78" y2="54" />
                    <line x1="44" y1="64" x2="76" y2="64" />
                    <line x1="46" y1="74" x2="74" y2="74" />
                    <line x1="45" y1="112" x2="75" y2="112" />
                  </g>
                )}
              </svg>
              <span className="mt-2 font-mono text-[10px] text-accent">{selectedSys.route}</span>
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-3">
              {/* System selector pills */}
              <div className="grid grid-cols-2 gap-1.5">
                {MEDNEXUS_SYSTEMS.map((sys) => {
                  const active = sys.id === selectedSys.id;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setSelectedSys(sys)}
                      className={cn(
                        "flex items-center justify-between border px-2 py-1.5 text-left font-mono text-[10px] transition-colors",
                        active
                          ? "border-accent bg-accent/15 text-foreground"
                          : "border-border bg-surface text-muted hover:text-foreground",
                      )}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <span
                          className="h-2 w-2 shrink-0"
                          style={{ backgroundColor: sys.color }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{sys.name}</span>
                      </span>
                      <span className="ml-1 shrink-0 text-[9px] text-subtle">{sys.parts}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dual Patient / Doctor interpretation panel */}
              <div className="border border-border bg-surface/90 p-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-subtle">
                  <span>
                    {selectedSys.name} · {selectedSys.parts} GLB Parts
                  </span>
                  <span className="text-accent">{selectedSys.layer}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-foreground/90">
                  {audienceMode === "clinician"
                    ? `${selectedSys.note} Structured SOAP draft pulls ICD-10 context, 28-drug FDA formulary interactions, and HL7 FHIR R4 provenance.`
                    : `Plain-language view highlights painful ${selectedSys.name.toLowerCase()} regions via /pain pinning and explains verified PubMed/WHO guidance without hallucinated thresholds.`}
                </p>
              </div>
            </div>
          </div>

          {/* 3-Layer Safety Architecture Interactive Toggle */}
          <div className="mt-4 border border-border bg-[#070809] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                Deterministic vs. LLM Guardrail Trace
              </span>
              <div className="inline-flex border border-border font-mono text-[10px] uppercase">
                <button
                  type="button"
                  onClick={() => setSafetyScenario("redflag")}
                  className={cn(
                    "px-2.5 py-1 transition-colors",
                    safetyScenario === "redflag"
                      ? "bg-accent font-bold text-accent-foreground"
                      : "bg-surface text-muted hover:text-foreground",
                  )}
                >
                  ACS Red Flag
                </button>
                <button
                  type="button"
                  onClick={() => setSafetyScenario("lab")}
                  className={cn(
                    "px-2.5 py-1 transition-colors",
                    safetyScenario === "lab"
                      ? "bg-accent font-bold text-accent-foreground"
                      : "bg-surface text-muted hover:text-foreground",
                  )}
                >
                  Lab OCR + Injection
                </button>
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="text-foreground">
                <span className="text-accent">STATE:</span>{" "}
                {safetyScenario === "redflag"
                  ? "rules_only_emergency_locked (LLM reassurance blocked)"
                  : "NO_RANGE_PROVIDED enforced · non-medical/injection lines quarantined"}
              </div>
              <div className="text-muted">
                {safetyScenario === "redflag"
                  ? "clinical_triage.py locks acute red-flag inputs before Ollama qwen2.5:1.5b inference and cites dated WHO/CDC provenance."
                  : "PyMuPDF + RapidOCR extract real values cleanly; missing lab intervals never fabricated; clinical_guardrails.py audits post-LLM text."}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial Case Breakdown */}
        <div className="relative flex min-w-0 flex-col justify-between gap-5 p-6 sm:p-8 lg:p-9">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-4 font-display text-7xl font-black leading-none text-white/[0.04] select-none sm:text-8xl"
          >
            01
          </span>

          <div className="space-y-4">
            <div>
              <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-foreground sm:text-5xl">
                {project.name}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-accent">
                {project.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>
            </div>

            <ProblemContributionRow
              project={project}
              accentClass="text-accent"
              dotClass="bg-accent"
            />

            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Key Engineering Capabilities
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90 sm:text-sm">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Icon name="check" width={14} height={14} className="mt-1 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech} tone={tech === "Three.js" || tech === "FastAPI" ? "accent" : "neutral"}>
                  {tech}
                </Tag>
              ))}
            </div>
          </div>

          <FlagshipActionRow project={project} onOpen={onOpen} accentStyle="lime" />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 *  02 // AURA — Native Android Vision HUD & Camera Viewfinder Composition
 *  Compositional identity: Full-width Masthead + Center Jetpack Compose
 *  HudFrame/AuraOverlay Viewfinder Simulator + Flanking Clean-Arch Dossier.
 * ========================================================================== */
type AuraModeKey = "detect" | "face" | "gesture";

const AURA_VIEW_MODES: Record<
  AuraModeKey,
  {
    label: string;
    pipelineTag: string;
    focusObject: string;
    targetCardTitle: string;
    targetCardSub: string;
    fps: string;
    modelFile: string;
    boxes: { label: string; conf: string; dist: string; x: number; y: number; w: number; h: number; primary?: boolean }[];
  }
> = {
  detect: {
    label: "EfficientDet-Lite2 + Depth",
    pipelineTag: "OBJECT DETECTION + MONOCULAR DEPTH",
    focusObject: "FOCUS › WORKSTATION MONITOR (0.94)",
    targetCardTitle: "Monitor · Est. ~1.1m ahead",
    targetCardSub: "COCO 80 + ML Kit 400+ tracking-ID cache · GPU delegate active",
    fps: "28 FPS · GPU",
    modelFile: "efficientdet_lite2.tflite",
    boxes: [
      { label: "Monitor", conf: "94%", dist: "~1.1m", x: 12, y: 22, w: 74, h: 38, primary: true },
      { label: "Keyboard", conf: "89%", dist: "~0.6m", x: 16, y: 66, w: 68, h: 16 },
    ],
  },
  face: {
    label: "MobileFaceNet [192D Offline]",
    pipelineTag: "OFFLINE BIOMETRIC COSINE SIMILARITY",
    focusObject: "FACE REGISTRY › MATCH (COS 0.86)",
    targetCardTitle: "YOGESH KUMAR · Offline Verified",
    targetCardSub: "mobile_facenet.tflite (112×112 RGB [-1,1]) · 192D vector in Room FaceDao",
    fps: "4-Thread TFLite",
    modelFile: "mobile_facenet.tflite",
    boxes: [
      { label: "ID: YOGESH", conf: "0.86", dist: "192D", x: 16, y: 20, w: 68, h: 46, primary: true },
    ],
  },
  gesture: {
    label: "MediaPipe + TTS + Gemini",
    pipelineTag: "HAND GESTURE + AURSPEAKER + TAP GEMINI",
    focusObject: "GESTURE › TAP-TO-IDENTIFY READY",
    targetCardTitle: "Audio TTS Queue · Gemini Gated",
    targetCardSub: "MediaPipe hand trigger queues AuraSpeaker TTS & tap-only GeminiVisionService",
    fps: "Quota Guard ON",
    modelFile: "GestureAnalyzer.kt + GeminiVision",
    boxes: [
      { label: "Hand Pinpoint", conf: "96%", dist: "~0.4m", x: 18, y: 36, w: 64, h: 36, primary: true },
    ],
  },
};

function AuraExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [mode, setMode] = useState<AuraModeKey>("detect");
  const current = AURA_VIEW_MODES[mode];

  return (
    <article
      id={`project-${project.slug}`}
      className="relative scroll-mt-20 border-2 border-violet/45 bg-[#08070D] shadow-brutal transition-colors hover:border-violet"
    >
      {/* Top Masthead with camera HUD telemetry strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-violet/35 bg-[#06060A] px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
          <span className="border border-violet bg-violet px-2.5 py-0.5 font-bold text-white">
            EXHIBITION 02
          </span>
          <span className="text-violet">{project.domainLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
          <span className="inline-flex items-center gap-1.5 border border-violet/50 bg-violet/10 px-2.5 py-0.5 text-violet">
            CAMERAX STREAM · {current.fps}
          </span>
        </div>
      </div>

      {/* Asymmetric 3-part composition: Left Brief & Problem | Center Interactive Phone HUD (340px) | Right Contribution & Modules */}
      <div className="grid gap-0 xl:grid-cols-[1.05fr_340px_1.05fr]">
        {/* Column 1: Product Statement, Problem Solved & Capabilities */}
        <div className="flex min-w-0 flex-col justify-between gap-6 border-b border-border p-6 sm:p-8 xl:border-b-0 xl:border-r">
          <div className="space-y-4">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
                {project.name}
              </h3>
              <span className="font-mono text-xs text-violet">KOTLIN · COMPOSE</span>
            </div>
            <p className="font-mono text-xs uppercase tracking-wider text-violet">{project.tagline}</p>
            <p className="text-sm leading-relaxed text-muted">{project.description}</p>

            {project.problemSolved && (
              <div className="border border-border bg-[#070809] p-4">
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                  Problem Solved
                </div>
                <p className="text-xs leading-relaxed text-foreground/90">{project.problemSolved}</p>
              </div>
            )}

            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Key Edge-AI Capabilities
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-foreground/90">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-violet" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <FlagshipActionRow project={project} onOpen={onOpen} accentStyle="violet" />
        </div>

        {/* Column 2: Realistic Jetpack Compose AuraScreen.kt HUD Viewfinder Simulator */}
        <div className="flex min-w-0 flex-col items-center justify-center border-b border-border bg-[#050609] p-5 xl:border-b-0 xl:border-r">
          <div className="mb-3 flex w-full max-w-[300px] flex-col gap-1.5">
            <div className="font-mono text-[10px] uppercase tracking-widest text-subtle">
              Switch On-Device Pipeline:
            </div>
            <div className="grid grid-cols-3 gap-1">
              {(Object.keys(AURA_VIEW_MODES) as AuraModeKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMode(key)}
                  className={cn(
                    "border px-1.5 py-1 font-mono text-[10px] uppercase transition-colors",
                    mode === key
                      ? "border-violet bg-violet font-bold text-white"
                      : "border-border bg-surface text-muted hover:text-foreground",
                  )}
                >
                  {key === "detect" ? "Detect" : key === "face" ? "Face 192D" : "Gesture"}
                </button>
              ))}
            </div>
          </div>

          {/* Rectilinear brutalist phone HUD frame inspired by AuraScreen.kt & HudFrame */}
          <div className="relative w-full max-w-[295px] border-2 border-violet/55 bg-[#04070B] p-3 shadow-brutal">
            <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-accent" aria-hidden="true" />
            <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-accent" aria-hidden="true" />
            <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-accent" aria-hidden="true" />
            <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-accent" aria-hidden="true" />

            <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px]">
              <span className="font-bold tracking-[0.28em] text-white">A U R A</span>
              <span className="flex items-center gap-1 border border-accent/50 bg-accent/10 px-1.5 py-0.5 text-[9px] text-accent">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                SCANNING
              </span>
            </div>

            <div className="mt-1.5 truncate font-mono text-[9px] uppercase tracking-wider text-accent">
              {current.focusObject}
            </div>

            <div className="relative mt-2 h-52 overflow-hidden border border-white/10 bg-[linear-gradient(to_right,rgba(168,85,247,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(168,85,247,0.08)_1px,transparent_1px)] [background-size:18px_18px]">
              {/* Sharp rectilinear optical reticle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 border border-violet/50"
              />

              {current.boxes.map((box) => (
                <div
                  key={box.label}
                  style={{ left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, height: `${box.h}%` }}
                  className={cn(
                    "absolute border transition-all duration-300",
                    box.primary
                      ? "border-accent bg-accent/10"
                      : "border-violet/80 bg-violet/10",
                  )}
                >
                  <div className="absolute inset-x-0 -top-4 flex items-center justify-between gap-1 font-mono text-[9px]">
                    <span
                      className={cn(
                        "truncate px-1 font-bold",
                        box.primary ? "bg-accent text-black" : "bg-violet text-white",
                      )}
                    >
                      {box.label} {box.conf}
                    </span>
                    <span className="shrink-0 bg-black/90 px-1 text-white">{box.dist}</span>
                  </div>
                </div>
              ))}

              {mode === "gesture" && (
                <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
                  <g stroke="#A855F7" strokeWidth="1.4" fill="#C6FF00">
                    <line x1="48" y1="68" x2="40" y2="54" />
                    <line x1="48" y1="68" x2="46" y2="42" />
                    <line x1="48" y1="68" x2="54" y2="43" />
                    <line x1="48" y1="68" x2="61" y2="49" />
                    <circle cx="40" cy="54" r="1.8" />
                    <circle cx="46" cy="42" r="1.8" />
                    <circle cx="54" cy="43" r="1.8" />
                    <circle cx="61" cy="49" r="1.8" />
                    <circle cx="48" cy="68" r="2.2" />
                  </g>
                </svg>
              )}
            </div>

            <div className="mt-2.5 border border-violet/40 bg-[#070B12] p-2.5">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase text-violet">
                <span>TARGET IDENTIFIED</span>
                <span>{current.modelFile}</span>
              </div>
              <div className="mt-1 font-mono text-[11px] font-bold text-white">
                {current.targetCardTitle}
              </div>
              <p className="mt-0.5 text-[10px] leading-snug text-muted">{current.targetCardSub}</p>
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] uppercase text-subtle">
              <span>SETTINGS</span>
              <span>HISTORY</span>
              <span className="border border-violet px-1.5 py-0.5 text-violet">REG FACE</span>
              <span>TTS ON</span>
            </div>
          </div>
        </div>

        {/* Column 3: Engineering Contribution, Clean Architecture & Stack */}
        <div className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="space-y-4">
            {project.contribution && (
              <div className="border border-violet/45 bg-[#070809] p-4">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-violet">
                  <span className="h-1.5 w-1.5 bg-violet" aria-hidden="true" />
                  <span>My Engineering Contribution</span>
                </div>
                <p className="text-xs leading-relaxed text-foreground/90">{project.contribution}</p>
              </div>
            )}

            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Verified Kotlin &amp; TFLite Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Tag
                    key={tech}
                    tone={tech === "Kotlin" || tech === "MobileFaceNet" || tech === "CameraX" ? "violet" : "neutral"}
                  >
                    {tech}
                  </Tag>
                ))}
              </div>
            </div>

            <div className="border border-border bg-surface/80 p-4 font-mono text-[11px]">
              <div className="text-[10px] uppercase tracking-widest text-violet">
                CLEAN ARCHITECTURE {"//"} HILT GRAPH
              </div>
              <div className="mt-2 space-y-1.5 text-muted">
                <div>
                  <span className="text-foreground">FaceRecognizer.kt:</span> 112×112 RGB [-1,1] → 192D float cosine similarity
                </div>
                <div>
                  <span className="text-foreground">ObjectDetection:</span> EfficientDet-Lite2 (~25-30 FPS GPU) + tracking-ID cache
                </div>
                <div>
                  <span className="text-foreground">Room Database:</span> FaceDao embeddings + ScanDao history + SettingsStore
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-3 font-mono text-[11px] text-subtle">
            Local Android workspace: verified in VERIFICATION_CHECKLIST.md & MODELS.md (prototype hardware SDK).
          </div>
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 *  03 // TRUCKLOGIC — Logistics Map Corridor, Real Asset & FMCSA ELD Console
 *  Compositional identity: Broadsheet Top Map/Route Banner + Split FMCSA State
 *  Simulator & Stepped 24h Canvas-Style Driver Log Grid below.
 * ========================================================================== */
const ROUTE_STOPS = [
  { id: "org", code: "ORD", label: "Chicago, IL", mi: "0 mi", kind: "ORIGIN · ON_DUTY", x: 14, y: 24 },
  { id: "pck", code: "MCI", label: "Kansas City, MO", mi: "510 mi", kind: "PICKUP (+1h) · 30m BREAK", x: 38, y: 54 },
  { id: "rst", code: "OKC-N", label: "Tulsa / I-44 Corridor", mi: "780 mi", kind: "10h RESET / 34h RESTART", x: 64, y: 66 },
  { id: "ful", code: "FTW", label: "Oklahoma Border", mi: "1,000 mi", kind: "FUEL STOP (+30m ON_DUTY)", x: 80, y: 74 },
  { id: "dst", code: "DAL", label: "Dallas, TX", mi: "1,020 mi", kind: "DROPOFF (+1h) · COMPLETE", x: 90, y: 84 },
] as const;

function TruckLogicExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [cycleUsed, setCycleUsed] = useState<10 | 68>(10);
  const [activeStopId, setActiveStopId] = useState<string>("rst");

  const selectedStop = ROUTE_STOPS.find((s) => s.id === activeStopId) ?? ROUTE_STOPS[2];
  const bannerImg = project.images?.[0];

  const sim =
    cycleUsed === 10
      ? {
          badge: "STANDARD LEGAL TRIP · NO CYCLE RESTART REQUIRED",
          summary:
            "70h accumulator stays comfortably within ceiling (10h used + ~19h shift duty < 70h). Enforces 11h driving cap, 30m break at 8h, 1,000-mile fuel stop, and 10h daily reset.",
          eldSegments: [
            { label: "OFF", top: "14%" },
            { label: "ON", top: "82%" },
            { label: "D", top: "60%" },
            { label: "SB", top: "36%" },
            { label: "D", top: "60%" },
          ],
          recap: "Cycle Start: 10.0h · Driving Added: 15.5h · Rests: 1×30m + 1×10h + Fuel",
        }
      : {
          badge: "70h/8d CEILING HIT · AUTOMATIC 34h CYCLE RESTART PREEMPTION",
          summary:
            "Starting at 68.0h/70h leaves 2.0h remaining before exhausting the federal 8-day rolling clock. Simulator yields min(2h, 11h, 14h, 8h), triggers a 34-hour restart, and resets cycle to 0.0h.",
          eldSegments: [
            { label: "D (2h)", top: "60%" },
            { label: "34h RESTART (OFF)", top: "14%" },
            { label: "OFF CONT.", top: "14%" },
            { label: "ON", top: "82%" },
            { label: "D", top: "60%" },
          ],
          recap: "Cycle Start: 68.0h -> Hit 70.0h Cap -> 34.0h OFF Restart -> Reset 0.0h",
        };

  return (
    <article
      id={`project-${project.slug}`}
      className="relative scroll-mt-20 border-2 border-blue/50 bg-[#080B12] shadow-brutal transition-colors hover:border-blue"
    >
      {/* Top Bar featuring verified TruckLogic brand emblem cleanly scaled */}
      <div className="grid items-center gap-4 border-b border-blue/35 bg-[#06090F] px-5 py-4 sm:px-8 lg:grid-cols-[1fr_auto]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="border border-blue bg-blue px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-white">
            EXHIBITION 03
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-blue">
            {project.domainLabel}
          </span>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-wider text-accent">
          9/9 DJANGO HOS ENGINE TESTS VERIFIED
        </div>
      </div>

      {/* Broadsheet Upper Band: Interactive Spatial Route Corridor SVG */}
      <div className="border-b border-border bg-[#060A11] p-5 sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-blue">
              SPATIAL CORRIDOR PROJECTION · ROUTETRACK.POINT_AT(METERS)
            </div>
            <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl">
              {project.name} — {project.tagline}
            </h3>
          </div>
          {bannerImg && (
            <div className="border border-border-strong bg-[#070809] px-4 py-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bannerImg.src}
                alt={bannerImg.alt}
                className="h-10 w-auto object-contain sm:h-12"
              />
            </div>
          )}
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
          <span>Active Route Corridor (Chicago, IL → Dallas, TX)</span>
          <span>Click any waypoint marker to inspect HOS injection:</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          {/* Interactive Map Corridor */}
          <div className="relative overflow-hidden border border-blue/35 bg-[#04070D] p-3">
            <svg
              viewBox="0 0 800 220"
              className="h-44 w-full sm:h-52"
              role="img"
              aria-label="Interactive heavy freight route corridor with HOS rest and fuel markers"
            >
              {/* Longitude/Latitude grid lines */}
              {[160, 320, 480, 640].map((gx) => (
                <line key={gx} x1={gx} y1="0" x2={gx} y2="220" stroke="#1E293B" strokeDasharray="4 4" />
              ))}
              {[55, 110, 165].map((gy) => (
                <line key={gy} x1="0" y1={gy} x2="800" y2={gy} stroke="#1E293B" strokeDasharray="4 4" />
              ))}

              {/* Simplified GraphHopper / Shapely polyline */}
              <polyline
                fill="none"
                stroke="#5865FF"
                strokeWidth="3.5"
                strokeLinejoin="round"
                points="112,52 210,88 304,118 425,135 512,145 640,163 720,185"
              />
              <polyline
                fill="none"
                stroke="#C6FF00"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                points="112,52 210,88 304,118 425,135 512,145 640,163 720,185"
              />

              {/* Interactive Location Markers */}
              {ROUTE_STOPS.map((stop) => {
                const cx = (stop.x / 100) * 800;
                const cy = (stop.y / 100) * 220;
                const active = stop.id === activeStopId;
                return (
                  <g
                    key={stop.id}
                    className="cursor-pointer"
                    onClick={() => setActiveStopId(stop.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select stop ${stop.label}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setActiveStopId(stop.id);
                    }}
                  >
                    {active && <circle cx={cx} cy={cy} r="16" fill="#C6FF00" fillOpacity="0.18" />}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={active ? 8 : 6}
                      fill={active ? "#C6FF00" : "#5865FF"}
                      stroke="#04070D"
                      strokeWidth="2"
                    />
                    <text
                      x={cx}
                      y={cy - 14}
                      textAnchor="middle"
                      fill={active ? "#C6FF00" : "#F5F5F0"}
                      fontSize="11"
                      fontFamily="monospace"
                      fontWeight="bold"
                    >
                      {stop.code} ({stop.mi})
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Active Waypoint Telemetry Readout */}
          <div className="flex min-w-0 flex-col justify-between border border-border bg-surface p-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-blue">
                WAYPOINT INTERCEPT {"//"} {selectedStop.code}
              </div>
              <div className="mt-1 font-display text-xl font-bold uppercase text-foreground">
                {selectedStop.label}
              </div>
              <div className="mt-1 font-mono text-xs text-accent">{selectedStop.kind}</div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Distance offset <span className="font-mono text-foreground">{selectedStop.mi}</span> projected onto
                Douglas-Peucker simplified GeoJSON polyline coordinates for deterministic map & ELD synchronization.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3">
              {ROUTE_STOPS.map((stop) => (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setActiveStopId(stop.id)}
                  className={cn(
                    "border px-2 py-1 font-mono text-[10px] uppercase transition-colors",
                    stop.id === activeStopId
                      ? "border-accent bg-accent font-bold text-accent-foreground"
                      : "border-border bg-[#070809] text-muted hover:text-foreground",
                  )}
                >
                  {stop.code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lower Split: HOS Cycle Simulator & 24h Stepped ELD Canvas Grid + Problem / Contribution */}
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Interactive 5-Clock HOS Simulator + Stepped 24h ELD Log Preview */}
        <div className="min-w-0 border-b border-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-blue">
                FMCSA 70-HOUR / 8-DAY STATE MACHINE
              </div>
              <div className="mt-0.5 font-display text-base font-bold uppercase text-foreground">
                Interactive HOS Cycle & 24h Canvas ELD Preview
              </div>
            </div>
            <div className="inline-flex border border-border bg-[#070809] font-mono text-[10px] uppercase">
              <button
                type="button"
                onClick={() => setCycleUsed(10)}
                className={cn(
                  "px-2.5 py-1 transition-colors",
                  cycleUsed === 10 ? "bg-blue font-bold text-white" : "text-muted hover:text-foreground",
                )}
              >
                C_used = 10h
              </button>
              <button
                type="button"
                onClick={() => setCycleUsed(68)}
                className={cn(
                  "px-2.5 py-1 transition-colors",
                  cycleUsed === 68 ? "bg-accent font-bold text-accent-foreground" : "text-muted hover:text-foreground",
                )}
              >
                C_used = 68h (34h)
              </button>
            </div>
          </div>

          {/* 5 synchronized federal clocks */}
          <div className="mb-4 grid grid-cols-5 gap-1.5 font-mono text-[10px]">
            {[
              { k: "DRIVE", v: "11h" },
              { k: "WINDOW", v: "14h" },
              { k: "BREAK", v: "8h" },
              { k: "CYCLE", v: `${cycleUsed}/70h` },
              { k: "FUEL", v: "1k mi" },
            ].map((c) => (
              <div key={c.k} className="border border-border bg-[#070809] p-2 text-center">
                <div className="text-[9px] text-subtle">{c.k}</div>
                <div className="mt-0.5 font-bold text-foreground">{c.v}</div>
              </div>
            ))}
          </div>

          <div className="border border-blue/40 bg-[#06090F] p-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
              {sim.badge}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{sim.summary}</p>

            {/* 24-Hour Stepped ELD Duty Status Strip */}
            <div className="mt-4 overflow-x-auto border border-border bg-[#04070B] p-3 font-mono text-[9px]">
              <div className="mb-2 flex justify-between text-subtle">
                <span>ELD SHEET PREVIEW (00 — 24 HRS)</span>
                <span className="text-foreground">{sim.recap}</span>
              </div>
              <div className="relative h-24 min-w-[360px] border border-border bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:25px_100%]">
                {(["OFF DUTY", "SLEEPER", "DRIVING", "ON DUTY"] as const).map((row, idx) => (
                  <div
                    key={row}
                    style={{ top: `${idx * 25}%` }}
                    className="absolute inset-x-0 flex h-1/4 items-center border-b border-white/10 px-2 text-subtle last:border-b-0"
                  >
                    {row}
                  </div>
                ))}
                {sim.eldSegments.map((seg, idx) => (
                  <div
                    key={`${seg.label}-${idx}`}
                    style={{ left: `${16 + idx * 16.5}%`, top: seg.top, width: "16.5%" }}
                    className="absolute -translate-y-1/2 border-t-2 border-accent px-1 pt-0.5 text-[8px] font-bold text-accent transition-all duration-300"
                  >
                    {seg.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Narrative, Problem Solved, Contribution, Stack & Case Study */}
        <div className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-muted">{project.description}</p>

            <ProblemContributionRow
              project={project}
              accentClass="text-blue"
              dotClass="bg-blue"
            />

            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Key Capabilities
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-blue" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech} tone={tech === "Django" || tech === "Shapely" || tech === "Leaflet" ? "blue" : "neutral"}>
                  {tech}
                </Tag>
              ))}
            </div>
          </div>

          <FlagshipActionRow project={project} onOpen={onOpen} accentStyle="blue" />
        </div>
      </div>
    </article>
  );
}

/* ============================================================================
 *  04 // ATLAS AI — Software Defect ML Benchmark, SHAP Drivers & Codebase MRI
 *  Compositional identity: Data-journalism split benchmark lab using exact
 *  verified evaluation.json numbers across 2,641 NASA PROMISE JM1 holdout files.
 * ========================================================================== */
const JM1_MODELS = [
  {
    name: "XGBoost",
    note: "Selected production classifier · highest specificity & overall accuracy",
    accuracy: 78.57,
    precision: 33.56,
    recall: 35.15,
    f1: 34.34,
    rocAuc: 71.72,
    prAuc: 33.35,
    specificity: 86.8,
    matrix: { tn: 1927, fp: 293, fn: 273, tp: 148 },
    recommended: true,
  },
  {
    name: "Random Forest",
    note: "Highest ROC-AUC ranking across tree ensemble estimators",
    accuracy: 74.67,
    precision: 31.49,
    recall: 50.12,
    f1: 38.68,
    rocAuc: 73.33,
    prAuc: 34.38,
    specificity: 79.32,
    matrix: { tn: 1761, fp: 459, fn: 210, tp: 211 },
    recommended: false,
  },
  {
    name: "Logistic Regression",
    note: "Linear baseline · top PR-AUC & F1 under SMOTE training balance",
    accuracy: 75.99,
    precision: 33.28,
    recall: 50.36,
    f1: 40.08,
    rocAuc: 72.99,
    prAuc: 34.79,
    specificity: 80.86,
    matrix: { tn: 1795, fp: 425, fn: 209, tp: 212 },
    recommended: false,
  },
  {
    name: "Dummy Baseline",
    note: "Stratified null baseline for sanity validation",
    accuracy: 50.81,
    precision: 16.39,
    recall: 50.83,
    f1: 24.78,
    rocAuc: 50.82,
    prAuc: 16.17,
    specificity: 50.81,
    matrix: { tn: 1128, fp: 1092, fn: 207, tp: 214 },
    recommended: false,
  },
] as const;

const SHAP_DRIVERS = [
  { feature: "McCabe Cyclomatic Complexity v(g)", role: "Pushes defect probability up when branching nests sharply", pct: 84 },
  { feature: "Essential Complexity ev(g)", role: "Unstructured control-flow jumps flagged across module graph", pct: 71 },
  { feature: "Halstead Volume & Effort (e)", role: "High cognitive operand/operator density increases fault risk", pct: 64 },
  { feature: "Lines of Code (loc)", role: "Oversized monolithic modules dilute review coverage", pct: 52 },
  { feature: "Git Commit Churn + Tarjan SCC", role: "Repo forensics pinpointing cyclic tight coupling hotspots", pct: 46 },
] as const;

function AtlasAIExhibition({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [selectedModelName, setSelectedModelName] = useState<string>("XGBoost");
  const [labTab, setLabTab] = useState<"benchmark" | "shap" | "mri">("benchmark");

  const activeModel = JM1_MODELS.find((m) => m.name === selectedModelName) ?? JM1_MODELS[0];

  return (
    <article
      id={`project-${project.slug}`}
      className="relative scroll-mt-20 border-2 border-accent/45 bg-[#090B0A] shadow-brutal transition-colors hover:border-accent"
    >
      {/* Top Diagnostic Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-[#070809] px-5 py-3.5 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
          <span className="border border-accent bg-accent px-2.5 py-0.5 font-bold text-accent-foreground">
            EXHIBITION 04
          </span>
          <span className="text-accent">{project.domainLabel}</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          NASA PROMISE JM1 · 13,204 TRAIN / 2,641 HOLDOUT
        </span>
      </div>

      {/* Main Asymmetric Split: Left Narrative Brief (0.9fr) | Right Quantitative Evaluation Lab (1.1fr) */}
      <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: Editorial Overview, Problem Solved, Engineering Contribution */}
        <div className="relative flex min-w-0 flex-col justify-between gap-6 border-b border-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-4 font-display text-7xl font-black leading-none text-white/[0.04] select-none sm:text-8xl"
          >
            04
          </span>

          <div className="space-y-5">
            <div>
              <h3 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-foreground sm:text-5xl">
                {project.name}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-wider text-accent">{project.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>
            </div>

            <ProblemContributionRow
              project={project}
              accentClass="text-accent"
              dotClass="bg-accent"
            />

            <div>
              <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Key Architecture & ML Capabilities
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/90">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <Icon name="check" width={13} height={13} className="mt-1 shrink-0 text-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Tag key={tech} tone={tech === "XGBoost" || tech === "SHAP" || tech === "Tree-sitter" ? "accent" : "neutral"}>
                  {tech}
                </Tag>
              ))}
            </div>
          </div>

          <FlagshipActionRow project={project} onOpen={onOpen} accentStyle="lime" />
        </div>

        {/* Right: Data Visualization & ML Model Comparison Workbench */}
        <div className="min-w-0 bg-[#060807] p-5 sm:p-8">
          {/* Workbench Mode Tabs */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-accent">
              EVALUATION.JSON {"//"} INTERACTIVE LAB
            </div>
            <div className="inline-flex border border-border bg-surface font-mono text-[10px] uppercase">
              {(
                [
                  { id: "benchmark", label: "JM1 Benchmark" },
                  { id: "shap", label: "SHAP Drivers" },
                  { id: "mri", label: "AST + RAG Graph" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLabTab(t.id)}
                  className={cn(
                    "px-3 py-1.5 transition-colors",
                    labTab === t.id ? "bg-accent font-bold text-accent-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {labTab === "benchmark" && (
            <div className="space-y-5">
              {/* Model Selector Strip */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {JM1_MODELS.map((m) => {
                  const active = m.name === activeModel.name;
                  return (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => setSelectedModelName(m.name)}
                      className={cn(
                        "border p-2.5 text-left font-mono transition-colors",
                        active
                          ? "border-accent bg-accent/15 text-foreground"
                          : "border-border bg-surface text-muted hover:text-foreground",
                      )}
                    >
                      <div className="flex items-center justify-between text-[10px] uppercase">
                        <span className="truncate font-bold">{m.name}</span>
                        {m.recommended && <span className="text-accent">*</span>}
                      </div>
                      <div className="mt-1 text-lg font-bold text-foreground">{m.accuracy}%</div>
                      <div className="text-[9px] text-subtle">SPEC {m.specificity}%</div>
                    </button>
                  );
                })}
              </div>

              <div className="border border-border bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold text-foreground">{activeModel.name}</span>
                  <span className="text-[11px] text-accent">{activeModel.note}</span>
                </div>

                {/* Metric Progress Comparison */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {[
                    { label: "Holdout Accuracy", value: activeModel.accuracy },
                    { label: "Specificity (Low FP)", value: activeModel.specificity },
                    { label: "ROC-AUC Score", value: activeModel.rocAuc },
                    { label: "F1 Score", value: activeModel.f1 },
                    { label: "Precision", value: activeModel.precision },
                    { label: "Recall", value: activeModel.recall },
                  ].map((metric) => (
                    <div key={metric.label} className="space-y-1">
                      <div className="flex justify-between font-mono text-[10px] uppercase">
                        <span className="text-muted">{metric.label}</span>
                        <span className="font-semibold text-foreground">{metric.value.toFixed(2)}%</span>
                      </div>
                      <div className="h-2 w-full bg-[#070809]">
                        <div
                          className="h-full bg-accent transition-all duration-300"
                          style={{ width: `${Math.min(100, metric.value)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 2x2 Holdout Confusion Matrix (2,641 total test modules) */}
                <div className="mt-5 border-t border-border pt-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase text-subtle">
                    <span>Confusion Matrix · n = 2,641 Untouched Holdout Modules</span>
                    <span>PR-AUC {activeModel.prAuc.toFixed(2)}%</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <div className="border border-accent/40 bg-accent/10 p-2.5">
                      <div className="text-[9px] text-accent">TRUE NEGATIVE (Clean Correctly Cleared)</div>
                      <div className="mt-0.5 text-lg font-bold text-foreground">{activeModel.matrix.tn}</div>
                    </div>
                    <div className="border border-border bg-[#070809] p-2.5">
                      <div className="text-[9px] text-subtle">FALSE POSITIVE (Alert Noise)</div>
                      <div className="mt-0.5 text-lg font-bold text-muted">{activeModel.matrix.fp}</div>
                    </div>
                    <div className="border border-border bg-[#070809] p-2.5">
                      <div className="text-[9px] text-subtle">FALSE NEGATIVE (Missed Risk)</div>
                      <div className="mt-0.5 text-lg font-bold text-muted">{activeModel.matrix.fn}</div>
                    </div>
                    <div className="border border-blue/40 bg-blue/10 p-2.5">
                      <div className="text-[9px] text-blue">TRUE POSITIVE (Defects Flagged)</div>
                      <div className="mt-0.5 text-lg font-bold text-foreground">{activeModel.matrix.tp}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {labTab === "shap" && (
            <div className="space-y-3 border border-border bg-surface p-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent">
                SHAP TreeExplainer · File-Level Risk Attribution
              </div>
              <p className="text-xs leading-relaxed text-muted">
                Instead of returning opaque probability scalars, Atlas AI explains each file prediction using exact
                TreeExplainer attributions over McCabe, Halstead, and structural AST features.
              </p>
              <div className="space-y-3 pt-2">
                {SHAP_DRIVERS.map((drv) => (
                  <div key={drv.feature} className="space-y-1 border border-border bg-[#070809] p-3">
                    <div className="flex items-center justify-between font-mono text-xs text-foreground">
                      <span>{drv.feature}</span>
                      <span className="text-accent">+{drv.pct} weight</span>
                    </div>
                    <div className="h-1.5 w-full bg-surface">
                      <div className="h-full bg-accent" style={{ width: `${drv.pct}%` }} />
                    </div>
                    <p className="text-[11px] text-muted">{drv.role}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {labTab === "mri" && (
            <div className="space-y-4 border border-border bg-surface p-5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-accent">
                4-View React Flow AST Graph + CodeBERT / Qdrant RAG
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    t: "Multi-Language AST",
                    d: "Tree-sitter + Python ast resolve CONTAINS, DEPENDS_ON, INHERITS & CALLS edges across .py, .js, .jsx, .ts, .tsx, and .java.",
                  },
                  {
                    t: "Tarjan SCC & Blast Radius",
                    d: "Detects cyclic package knots and runs 1–3 hop downstream impact queries via Neo4j or disk-backed LocalGraphStore.",
                  },
                  {
                    t: "CodeBERT + Qdrant RAG",
                    d: "768-dim microsoft/codebert-base semantic embeddings enriched with structural IMPORTS context and graph neighborhood expansion.",
                  },
                  {
                    t: "Leak-Free SMOTE Isolation",
                    d: "StandardScaler and SMOTE balancing run strictly inside training splits — holdout evaluation (n = 2,641) remains untouched.",
                  },
                ].map((card) => (
                  <div key={card.t} className="border border-border bg-[#070809] p-3.5">
                    <div className="font-mono text-xs font-bold text-foreground">{card.t}</div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{card.d}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
