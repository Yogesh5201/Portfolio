"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/utils";

export interface TelemetrySignal {
  id: string;
  slug: string;
  code: string;
  title: string;
  metric: string;
  subsystem: string;
  x: number;
  y: number;
  color: string;
}

export const HERO_SIGNALS: TelemetrySignal[] = [
  {
    id: "mednexus",
    slug: "mednexus",
    code: "01",
    title: "MEDNEXUS",
    subsystem: "3D Anatomy · Rules-Locked Clinical AI",
    metric: "1,065 Meshes · 44/44 Tests",
    x: 0.14,
    y: 0.30,
    color: "#C6FF00",
  },
  {
    id: "aura",
    slug: "aura",
    code: "02",
    title: "AURA",
    subsystem: "Kotlin · CameraX · MobileFaceNet",
    metric: "192D Offline ID · ~28 FPS GPU",
    x: 0.38,
    y: 0.72,
    color: "#A855F7",
  },
  {
    id: "trucklogic",
    slug: "trucklogic",
    code: "03",
    title: "TRUCKLOGIC",
    subsystem: "Django · Shapely · 5-Clock HOS",
    metric: "FMCSA 70h/8d · 24h Canvas ELD",
    x: 0.62,
    y: 0.30,
    color: "#5865FF",
  },
  {
    id: "atlas-ai",
    slug: "atlas-ai",
    code: "04",
    title: "ATLAS AI",
    subsystem: "Tree-sitter AST · XGBoost · SHAP",
    metric: "78.57% Acc · 86.80% Spec (JM1)",
    x: 0.86,
    y: 0.72,
    color: "#C6FF00",
  },
];

/**
 * Interactive Horizontal Systems Bus schematic mounted cleanly inside its own
 * structural bay beneath the full-width editorial headline — never overlapping copy.
 */
export function HeroSystemsField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedId, setSelectedId] = useState<string>("mednexus");
  const [cursorCoords, setCursorCoords] = useState({ x: 50, y: 50 });
  const pointerRef = useRef({ x: 0.5, y: 0.5, inside: false });
  const selectedIdRef = useRef<string>("mednexus");

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let w = 0;
    let h = 0;
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const rx = (e.clientX - rect.left) / rect.width;
      const ry = (e.clientY - rect.top) / rect.height;
      if (rx >= 0 && rx <= 1 && ry >= 0 && ry <= 1) {
        pointerRef.current = { x: rx, y: ry, inside: true };
        setCursorCoords({ x: Math.round(rx * 100), y: Math.round(ry * 100) });

        let nearest = HERO_SIGNALS[0]!;
        let minDist = Infinity;
        for (const sig of HERO_SIGNALS) {
          const d = Math.hypot(sig.x - rx, sig.y - ry);
          if (d < minDist) {
            minDist = d;
            nearest = sig;
          }
        }
        if (minDist < 0.25 && nearest.id !== selectedIdRef.current) {
          selectedIdRef.current = nearest.id;
          setSelectedId(nearest.id);
        }
      } else {
        pointerRef.current.inside = false;
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const draw = () => {
      if (w === 0 || h === 0) return;
      ctx.clearRect(0, 0, w, h);

      // Subtle architectural grid
      const step = 26;
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(34, 38, 46, 0.55)";
      for (let gx = step; gx < w; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = step; gy < h; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const busY = h * 0.5 + (pointerRef.current.inside ? (pointerRef.current.y - 0.5) * 6 : 0);

      // Horizontal primary data bus spine
      ctx.strokeStyle = "rgba(92, 97, 108, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w * 0.06, busY);
      ctx.lineTo(w * 0.94, busY);
      ctx.stroke();

      // Pointer vertical scan crosshair when hovering
      if (pointerRef.current.inside) {
        const px = pointerRef.current.x * w;
        ctx.strokeStyle = "rgba(198, 255, 0, 0.2)";
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.moveTo(px, 0);
        ctx.lineTo(px, h);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Vertical orthogonal branches & signals along the bus
      HERO_SIGNALS.forEach((sig, idx) => {
        const sx = w * sig.x + (pointerRef.current.inside ? (pointerRef.current.x - 0.5) * 8 : 0);
        const sy = h * sig.y;
        const active = sig.id === selectedIdRef.current;

        // Vertical drop trace from bus
        ctx.strokeStyle = active ? sig.color : "rgba(58, 64, 78, 0.85)";
        ctx.lineWidth = active ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(sx, busY);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        // Junction tick on main bus
        ctx.fillStyle = active ? sig.color : "#3A404E";
        ctx.fillRect(sx - 2.5, busY - 2.5, 5, 5);

        // Data packet moving vertically when motion enabled
        if (!prefersReduced) {
          const p = (t * 0.022 + idx * 0.25) % 1;
          const py = busY + (sy - busY) * p;
          ctx.fillStyle = sig.color;
          ctx.fillRect(sx - 2, py - 2, 4, 4);
        }

        // Sharp brutalist node terminal box
        ctx.fillStyle = active ? sig.color : "#070809";
        ctx.fillRect(sx - 6, sy - 6, 12, 12);
        ctx.strokeStyle = sig.color;
        ctx.lineWidth = active ? 2 : 1.25;
        ctx.strokeRect(sx - 6, sy - 6, 12, 12);

        // Node label safely centered above or below node
        ctx.fillStyle = active ? "#F5F5F0" : "#92959E";
        ctx.font = "700 10px ui-monospace, SFMono-Regular, monospace";
        ctx.textAlign = "center";
        const labelY = sig.y < 0.5 ? sy - 14 : sy + 18;
        ctx.fillText(w < 380 ? sig.code : `${sig.code} ${sig.title}`, sx, labelY);
      });
    };

    const tick = () => {
      t += 1;
      draw();
      if (!prefersReduced) rafId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const active = HERO_SIGNALS.find((s) => s.id === selectedId) ?? HERO_SIGNALS[0]!;

  return (
    <div className="flex flex-col border-2 border-border-strong bg-surface shadow-brutal">
      {/* Workbench Title Strip */}
      <div className="flex items-center justify-between border-b border-border bg-[#070809] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-accent">FLAGSHIP_BUS {"//"} LIVE INTERACTIVE TOPOLOGY</span>
        <span className="tabular-nums text-subtle">
          X:{String(cursorCoords.x).padStart(2, "0")} · Y:{String(cursorCoords.y).padStart(2, "0")}
        </span>
      </div>

      {/* Dedicated Horizontal Bus Canvas */}
      <div className="relative h-36 w-full bg-[#060709] sm:h-44">
        <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
      </div>

      {/* Node Selector Tabs */}
      <div className="grid grid-cols-4 border-t border-border bg-[#070809]">
        {HERO_SIGNALS.map((sig) => {
          const isSelected = sig.id === active.id;
          return (
            <button
              key={sig.id}
              type="button"
              onClick={() => setSelectedId(sig.id)}
              className={cn(
                "border-r border-border py-2 font-mono text-[10px] uppercase tracking-wider transition-colors last:border-r-0",
                isSelected
                  ? "bg-accent font-bold text-accent-foreground"
                  : "text-muted hover:bg-elevated hover:text-foreground",
              )}
            >
              {sig.code} {sig.id === "trucklogic" ? "TRUCK" : sig.id === "atlas-ai" ? "ATLAS" : sig.title.slice(0, 4)}
            </button>
          );
        })}
      </div>

      {/* Docked Readout Panel */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-foreground">
            <span className="text-accent">{active.code}</span>
            <span>{active.title}</span>
          </div>
          <p className="mt-0.5 truncate font-mono text-[11px] text-muted">{active.subsystem}</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">{active.metric}</p>
        </div>

        <Link
          href={`/#project-${active.slug}`}
          className="inline-flex shrink-0 items-center gap-1.5 border border-border-strong bg-[#070809] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          <span>Inspect</span>
          <Icon name="arrow-up-right" width={12} height={12} />
        </Link>
      </div>
    </div>
  );
}
