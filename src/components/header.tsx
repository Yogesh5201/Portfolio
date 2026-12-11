"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { visibleNavItems, site } from "@/content";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/icons";

export function Header() {
  const items = visibleNavItems();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (pathname !== "/") {
      setActiveSection("");
      return () => window.removeEventListener("scroll", onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          const top = visible.reduce((prev, curr) =>
            prev.boundingClientRect.top > curr.boundingClientRect.top ? prev : curr,
          );
          setActiveSection(`#${top.target.id}`);
        }
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );

    items
      .filter((i) => i.href.startsWith("/#"))
      .forEach((item) => {
        const id = item.href.replace("/", "");
        const el = document.querySelector(id);
        if (el) observer.observe(el);
      });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [items, pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        scrolled ? "border-border bg-canvas/95 backdrop-blur-sm" : "border-border/70 bg-canvas/90",
      )}
    >
      <div className="mx-auto flex h-14 max-w-content items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="/"
            className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-[0.14em]"
            aria-label={`${site.name} — home`}
          >
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-accent bg-accent font-mono text-xs font-bold text-accent-foreground transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-brutal-lime-sm">
              {site.initials}
            </span>
            <span className="text-foreground">{site.name}</span>
          </Link>

          <span className="hidden border-l border-border pl-4 font-mono text-[11px] text-subtle xl:inline-flex">
            IST {istTime || "--:--"}
          </span>
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {items.map((item) => {
            const isActive = item.route
              ? pathname === item.href
              : pathname === "/" && activeSection === item.href.replace("/", "");

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-1.5 whitespace-nowrap border px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors xl:px-2.5 xl:text-[11px]",
                  isActive
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-transparent text-muted hover:border-border hover:text-foreground",
                )}
              >
                <span className={isActive ? "text-accent" : "text-subtle"}>{item.code}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}

          <span aria-hidden className="mx-1.5 h-5 w-px bg-border xl:mx-2" />

          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command launcher"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-border-strong bg-surface px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground transition-all hover:border-accent hover:text-accent xl:gap-2 xl:px-3 xl:text-[11px]"
          >
            <Icon name="terminal" width={13} height={13} />
            <span>CMD</span>
            <kbd className="hidden border border-border bg-elevated px-1 text-[10px] text-muted xl:inline">Ctrl+K</kbd>
          </button>
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command launcher"
            className="inline-flex h-9 items-center gap-1.5 border border-border bg-surface px-2.5 font-mono text-[11px] text-foreground"
          >
            <Icon name="search" width={14} height={14} />
            <span>CMD</span>
          </button>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center border border-border bg-surface text-foreground"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-canvas lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-content flex-col divide-y divide-border px-4 py-2">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-3.5 font-mono text-xs uppercase tracking-wider text-foreground hover:text-accent"
              >
                <span>{item.label}</span>
                <span className="text-subtle">{item.code}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
