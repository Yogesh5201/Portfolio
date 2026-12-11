"use client";

import { useState } from "react";
import { site, socials } from "@/content";
import { Section } from "@/components/primitives";
import { Icon } from "@/components/icons";

export function Contact({ index }: { index?: string }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(site.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Section id="contact" index={index} eyebrow="Communication Terminal">
      <div className="relative border-2 border-border-strong bg-surface p-6 shadow-brutal-lime sm:p-10 lg:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 tech-grid-dense opacity-35" />

        <div className="relative grid gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 border border-accent bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              <span>Ready for Engineering Teams &amp; Product Builds</span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Let&apos;s Ship Something{" "}
              <span className="mt-2 inline-block bg-accent px-2.5 py-0.5 text-accent-foreground">
                Worth Running.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m open to Software Engineering Internships, Full-Stack &amp; AI Systems engineering
              roles, and high-craft product collaborations through{" "}
              <strong className="text-foreground">YOTAVIX</strong>. Reach out directly — I respond fast.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="brutal-btn-primary inline-flex items-center gap-2.5 px-5 py-3 text-xs"
              >
                <Icon name="mail" width={15} height={15} />
                <span>{site.email}</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="brutal-btn-secondary inline-flex items-center gap-2 px-4 py-3 text-xs"
              >
                <Icon name={copied ? "check" : "copy"} width={14} height={14} />
                <span>{copied ? "Copied Email" : "Copy Address"}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-subtle">
              {"// DIRECT PROFILES"}
            </p>
            {socials
              .filter((s) => s.icon !== "mail")
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between border border-border bg-canvas px-4 py-3 font-mono text-xs transition-colors hover:border-accent"
                >
                  <span className="flex items-center gap-3 text-foreground group-hover:text-accent">
                    <Icon name={s.icon} width={15} height={15} />
                    <span className="uppercase">{s.label}</span>
                  </span>
                  <span className="flex items-center gap-2 text-subtle group-hover:text-foreground">
                    <span>{s.handle}</span>
                    <Icon name="arrow-up-right" width={13} height={13} />
                  </span>
                </a>
              ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
