"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { site, projects, skills, awards } from "@/content";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export function DeveloperMode() {
  const [active, setActive] = useState(false);
  const [, setSequence] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (active && e.key === "Escape") {
        setActive(false);
        return;
      }
      setSequence((prev) => {
        const next = [...prev, e.key];
        if (next.length > KONAMI_CODE.length) next.shift();
        if (next.join(",") === KONAMI_CODE.join(",")) {
          setActive((a) => !a);
          return [];
        }
        const isMatch = next.every((key, i) => key === KONAMI_CODE[i]);
        return isMatch ? next : e.key === KONAMI_CODE[0] ? [e.key] : [];
      });
    };

    const onToggle = () => setActive((a) => !a);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("toggle-dev-terminal", onToggle);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("toggle-dev-terminal", onToggle);
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = "hidden";
    setHistory([
      `[BOOT] YK_SYSTEMS tty1 · ${site.name} (${site.role})`,
      `[DATA] Loaded ${projects.length} verified systems across ${skills.length} engineering stacks.`,
      `[INFO] Type 'help' for interactive commands or 'exit' to close.`,
    ]);
    setTimeout(() => inputRef.current?.focus(), 50);

    return () => {
      document.body.style.overflow = "";
      setHistory([]);
      setInput("");
    };
  }, [active]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const out: string[] = [`guest@yk-sys:~$ ${raw}`];

    if (cmd === "help") {
      out.push(
        "Commands: whoami | flagships | stats | awards | lab | clear | exit",
      );
    } else if (cmd === "whoami") {
      out.push(
        `${site.name} — Co-Founder & Lead Full-Stack Developer @ YOTAVIX`,
        `B.E. CSE, Chitkara University (2024–2028) · CGPA 9.54/10`,
        `GitHub: github.com/Yogesh5201 · LeetCode: Yogesh_Kumar697`,
      );
    } else if (cmd === "flagships") {
      projects
        .filter((p) => p.tier === "flagship")
        .forEach((p, idx) => {
          out.push(`0${idx + 1}. ${p.name} [${p.primaryCategory}] — ${p.tagline}`);
        });
    } else if (cmd === "stats") {
      out.push(
        `Verified Projects: ${projects.length}`,
        `Flagships: ${projects.filter((p) => p.tier === "flagship").length} | Featured: ${projects.filter((p) => p.tier === "featured").length} | Archive: ${projects.filter((p) => p.tier === "archive").length}`,
        `DSA Solved: 600+ | CGPA: 9.54/10`,
      );
    } else if (cmd === "awards") {
      awards.forEach((a) => out.push(`* ${a.title} (${a.issuer})`));
    } else if (cmd === "lab") {
      setActive(false);
      router.push("/lab");
      return;
    } else if (cmd === "clear") {
      setHistory([]);
      return;
    } else if (cmd === "exit" || cmd === "quit") {
      setActive(false);
      return;
    } else if (cmd) {
      out.push(`Unknown command '${cmd}'. Type 'help'.`);
    }

    setHistory((prev) => [...prev, ...out]);
  };

  if (!active) return null;

  return (
    <div
      role="dialog"
      aria-label="Interactive developer terminal"
      className="fixed inset-0 z-[100] flex flex-col border-4 border-accent bg-canvas p-5 font-mono text-xs text-accent sm:p-8 sm:text-sm"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <span className="uppercase tracking-widest text-foreground">
          YK // ENGINEER TERMINAL (tty1)
        </span>
        <button
          type="button"
          onClick={() => setActive(false)}
          className="border border-accent px-3 py-1 text-xs uppercase text-accent hover:bg-accent hover:text-accent-foreground"
        >
          EXIT [ESC]
        </button>
      </div>

      <div className="mt-4 flex-1 space-y-1.5 overflow-y-auto text-foreground/90">
        {history.map((line, i) => (
          <p key={i} className={line.startsWith("guest@") ? "text-accent" : "text-foreground/85"}>
            {line}
          </p>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(input);
          setInput("");
        }}
        className="mt-4 flex items-center gap-2 border-t border-border pt-4"
      >
        <span className="text-accent">guest@yk-sys:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help'..."
          className="flex-1 bg-transparent text-foreground placeholder:text-subtle focus:outline-none"
        />
      </form>
    </div>
  );
}
