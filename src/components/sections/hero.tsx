"use client";

import Link from "next/link";
import { site, stats, socials } from "@/content";
import { Container } from "@/components/primitives";
import { Icon } from "@/components/icons";
import { HeroSystemsField } from "@/components/hero-systems-field";

export function Hero() {
  const openResumeDossier = () => {
    window.dispatchEvent(new CustomEvent("open-interactive-resume"));
  };

  return (
    <section
      id="top"
      className="relative flex flex-col justify-between border-b border-border bg-canvas lg:min-h-[calc(100dvh-3.5rem)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 tech-grid opacity-25" />

      <Container className="relative z-10 flex flex-1 flex-col justify-between py-5 sm:py-7 lg:py-8">
        {/* TOP METADATA RAIL */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[10px] uppercase tracking-wider sm:text-[11px]">
          <div className="inline-flex items-center gap-2 border border-border-strong bg-surface px-2.5 py-1">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            <span className="text-foreground">OPEN FOR SWE INTERNSHIPS &amp; AI ROLES</span>
          </div>

          <div className="hidden items-center gap-3 text-muted md:flex">
            <span>CO-FOUNDER @ YOTAVIX</span>
            <span className="text-subtle">{"//"}</span>
            <span>CHITKARA UNIVERSITY CSE &apos;28</span>
          </div>
        </div>

        {/* FULL-WIDTH MONUMENTAL EDITORIAL HEADLINE (Zero Overlap Architecture) */}
        <div className="my-auto py-5 sm:py-6 lg:py-8">
          <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="border border-accent bg-accent px-2 py-0.5 font-bold text-accent-foreground">
              01
            </span>
            <span className="font-semibold text-foreground">{site.name}</span>
            <span className="text-subtle">{"//"}</span>
            <span className="text-muted">FULL-STACK DEVELOPER &amp; AI SYSTEMS ENGINEER</span>
          </div>

          <h1 className="font-display text-[clamp(2.35rem,6.1vw,6.1rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-foreground">
            <span className="block">I BUILD SYSTEMS THAT</span>
            <span className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-2 sm:gap-x-5">
              <span className="inline-block bg-accent px-3 py-0.5 text-accent-foreground shadow-brutal-sm">
                THINK,
              </span>
              <span>
                SCALE <span className="text-blue">&amp;</span> SOLVE.
              </span>
            </span>
          </h1>

          {/* LOWER ASYMMETRIC DECK: Left Narrative + Actions | Right Live Interactive Systems Bus */}
          <div className="mt-7 grid items-start gap-6 border-t border-border pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <div className="min-w-0">
              <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                Co-Founder &amp; Lead Full-Stack Developer at <strong className="font-semibold text-foreground">YOTAVIX</strong>.
                Architecting verifiable products across healthcare intelligence, native Android vision HUDs,
                FMCSA logistics compliance, and AST/ML developer platforms.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <Link
                  href="/#work"
                  className="brutal-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:px-5 sm:py-3"
                >
                  <span>Explore Projects</span>
                  <Icon name="arrow-right" width={14} height={14} />
                </Link>

                <Link
                  href="/#experience"
                  onClick={openResumeDossier}
                  className="brutal-btn-secondary inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:px-5 sm:py-3"
                >
                  <Icon name="file-text" width={14} height={14} />
                  <span>Interactive Resume</span>
                </Link>

                <div className="flex flex-wrap items-center gap-2">
                  {socials
                    .filter((s) => s.label !== "Email")
                    .map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 border border-border bg-surface px-2.5 py-2 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent sm:px-3 sm:py-2.5 sm:text-[11px]"
                      >
                        <Icon name={s.icon} width={13} height={13} />
                        <span>{s.label}</span>
                      </a>
                    ))}
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <HeroSystemsField />
            </div>
          </div>
        </div>

        {/* BOTTOM METRICS & SCROLL RAIL */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4 sm:gap-x-8">
            {stats.map((st) => (
              <div key={st.label}>
                <span className="block font-mono text-[9px] uppercase tracking-widest text-subtle">
                  {st.label}
                </span>
                <span className="font-display text-base font-bold tabular-nums text-foreground sm:text-lg">
                  {st.value}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#work"
            aria-label="Scroll to Selected Engineering Work"
            className="group inline-flex items-center gap-3 border border-border-strong bg-surface px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <span className="relative h-6 w-1 overflow-hidden bg-border" aria-hidden="true">
              <span className="absolute left-0 top-0 h-2.5 w-full bg-accent motion-safe:animate-[bounce_1.8s_infinite]" />
            </span>
            <span className="leading-tight">
              <span className="block text-accent">SCROLL</span>
              <span>02 {"//"} WORK</span>
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
