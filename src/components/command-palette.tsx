"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { visibleNavItems, site, socials, projects } from "@/content";
import type { IconName } from "@/content/types";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

type Command = {
  id: string;
  label: string;
  meta?: string;
  icon: IconName;
  group: string;
  action: () => void;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    const onOpenEvent = () => setOpen(true);

    document.addEventListener("keydown", down);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = "";
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      setOpen(false);
    };
    dialog.addEventListener("cancel", onCancel);
    return () => dialog.removeEventListener("cancel", onCancel);
  }, []);

  const commands: Command[] = useMemo(
    () => [
      ...visibleNavItems().map((item) => ({
        id: `nav-${item.href}`,
        label: `Jump to ${item.label}`,
        meta: item.code,
        icon: "arrow-right" as IconName,
        group: "Navigation",
        action: () => {
          router.push(item.href);
          setOpen(false);
        },
      })),
      ...projects.map((proj) => ({
        id: `proj-${proj.slug}`,
        label: proj.name,
        meta: `${proj.tier.toUpperCase()} · ${proj.primaryCategory}`,
        icon: (proj.tier === "flagship" ? "cpu" : "code") as IconName,
        group: "Systems & Archive",
        action: () => {
          setOpen(false);
          if (proj.tier === "archive") {
            router.push("/#archive");
            setTimeout(() => {
              window.dispatchEvent(new CustomEvent("inspect-archive-project", { detail: proj.slug }));
            }, 150);
          } else {
            router.push(`/#project-${proj.slug}`);
          }
        },
      })),
      {
        id: "action-copy-email",
        label: `Copy Email (${site.email})`,
        meta: "CLIPBOARD",
        icon: "copy",
        group: "Actions",
        action: () => {
          navigator.clipboard?.writeText(site.email);
          setCopiedNotice(true);
          setTimeout(() => {
            setCopiedNotice(false);
            setOpen(false);
          }, 600);
        },
      },
      {
        id: "action-print-resume",
        label: "Print Interactive Dossier / Save PDF",
        meta: "RESUME",
        icon: "printer",
        group: "Actions",
        action: () => {
          setOpen(false);
          router.push("/#experience");
          setTimeout(() => window.print(), 300);
        },
      },
      {
        id: "action-dev-terminal",
        label: "Open Developer Terminal (tty1)",
        meta: "KONAMI",
        icon: "terminal",
        group: "Actions",
        action: () => {
          setOpen(false);
          window.dispatchEvent(new CustomEvent("toggle-dev-terminal"));
        },
      },
      {
        id: "action-3d-lab",
        label: "Enter 3D Facility (/lab)",
        meta: "THREE.JS",
        icon: "compass",
        group: "Actions",
        action: () => {
          setOpen(false);
          router.push("/lab");
        },
      },
      ...socials.map((social) => ({
        id: `social-${social.label}`,
        label: `Open ${social.label}`,
        meta: social.handle,
        icon: social.icon,
        group: "External Endpoints",
        action: () => {
          window.open(social.href, social.href.startsWith("http") ? "_blank" : "_self", "noreferrer,noopener");
          setOpen(false);
        },
      })),
    ],
    [router],
  );

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands.slice(0, 18);
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || (c.meta && c.meta.toLowerCase().includes(q)) || c.group.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const groups = useMemo(() => {
    return filteredCommands.reduce((acc, cmd) => {
      if (!acc[cmd.group]) acc[cmd.group] = [];
      acc[cmd.group]!.push(cmd);
      return acc;
    }, {} as Record<string, Command[]>);
  }, [filteredCommands]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (!open || filteredCommands.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (i + 1) % filteredCommands.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => (i - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        filteredCommands[activeIndex]?.action();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, activeIndex, filteredCommands]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      onClick={(e) => {
        if (e.target === dialogRef.current) setOpen(false);
      }}
      className="m-auto h-auto max-h-[75dvh] w-[94vw] max-w-2xl border border-border-strong bg-surface p-0 text-foreground shadow-brutal-lime backdrop:bg-black/80"
    >
      <div className="flex max-h-[75dvh] flex-col">
        <div className="flex items-center gap-3 border-b border-border bg-canvas px-4 py-3.5">
          <span className="font-mono text-xs font-bold text-accent">{">"}</span>
          <input
            autoFocus
            type="text"
            placeholder="Search 43 systems, sections, or actions (e.g. MedNexus, Android, Lab)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent font-mono text-sm text-foreground placeholder:text-subtle focus:outline-none"
          />
          {copiedNotice && <span className="font-mono text-[11px] text-accent">COPIED</span>}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="border border-border bg-elevated px-2 py-0.5 font-mono text-[10px] uppercase text-muted hover:text-foreground"
          >
            ESC
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2">
          {filteredCommands.length === 0 ? (
            <div className="p-8 text-center font-mono text-xs uppercase text-muted">
              No matching systems or commands found.
            </div>
          ) : (
            Object.entries(groups).map(([group, groupCommands]) => (
              <div key={group} className="mb-3 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  {"// "} {group}
                </div>
                <div className="flex flex-col">
                  {groupCommands.map((command) => {
                    const globalIndex = filteredCommands.findIndex((c) => c.id === command.id);
                    const isActive = globalIndex === activeIndex;

                    return (
                      <button
                        key={command.id}
                        type="button"
                        onClick={command.action}
                        onMouseEnter={() => setActiveIndex(globalIndex)}
                        className={cn(
                          "flex w-full items-center gap-3 border-l-2 px-3 py-2.5 text-left font-mono text-xs transition-colors",
                          isActive
                            ? "border-accent bg-accent/10 text-accent"
                            : "border-transparent text-muted hover:bg-elevated hover:text-foreground",
                        )}
                      >
                        <Icon name={command.icon} width={15} height={15} />
                        <span className="flex-1 truncate font-medium">{command.label}</span>
                        {command.meta && (
                          <span className="text-[10px] uppercase tracking-wider text-subtle">{command.meta}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-canvas px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-subtle">
          <span>↑↓ Navigate · ↵ Execute</span>
          <span>{projects.length} Systems Indexed</span>
        </div>
      </div>
    </dialog>
  );
}
