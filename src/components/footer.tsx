"use client";

import Link from "next/link";
import { site, socials, visibleNavItems, projects } from "@/content";
import { Icon } from "@/components/icons";
import { Container } from "@/components/primitives";

export function Footer() {
  const year = new Date().getFullYear();

  const openTerminal = () => {
    window.dispatchEvent(new CustomEvent("toggle-dev-terminal"));
  };

  return (
    <footer className="border-t border-border bg-surface/60 py-10 sm:py-12">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em]">
              <span className="inline-flex h-7 w-7 items-center justify-center border border-accent bg-accent text-xs font-bold text-accent-foreground">
                {site.initials}
              </span>
              <span>{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted">{site.role}</p>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-subtle">
              {site.location} · {site.timezone} · {projects.length} VERIFIED SYSTEMS
            </p>
            <button
              type="button"
              onClick={openTerminal}
              className="mt-5 inline-flex items-center gap-2 border border-border bg-canvas px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Icon name="terminal" width={13} height={13} />
              Launch Dev Terminal
            </button>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-2.5">
            <p className="eyebrow mb-1 text-accent">Index</p>
            {visibleNavItems().map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors hover:text-foreground"
              >
                <span className="text-subtle">{item.code}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5">
            <p className="eyebrow mb-1 text-accent">Endpoints</p>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer noopener" : undefined}
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                <Icon name={s.icon} width={14} height={14} />
                <span>{s.label}</span>
                {s.handle && <span className="text-subtle">({s.handle})</span>}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-5 font-mono text-[11px] uppercase tracking-wider text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name} · YOTAVIX · B.E. CSE (2024–2028)
          </p>
          <p>Next.js · TypeScript · Strict Dark System · Ctrl+K Command Launcher</p>
        </div>
      </Container>
    </footer>
  );
}
