"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { Canvas } from "@react-three/fiber";
import { Environment, Stars, Bvh, PerformanceMonitor, Preload } from "@react-three/drei";
import { Facility } from "./facility";
import { PlayerCamera } from "./player";

export function GameCanvas() {
  const [dpr, setDpr] = useState(1.5);

  return (
    <div className="relative h-full w-full bg-[#050505]">
      <Canvas camera={{ position: [0, 4, 14], fov: 50 }} dpr={dpr}>
        <PerformanceMonitor onIncline={() => setDpr(1.5)} onDecline={() => setDpr(1)} />
        <color attach="background" args={["#050505"]} />
        <fog attach="fog" args={["#050505", 20, 100]} />

        <ambientLight intensity={0.25} />
        <directionalLight position={[10, 20, 10]} intensity={1} castShadow />
        <Environment preset="night" />
        <Stars radius={100} depth={50} count={3500} factor={4} saturation={0} fade speed={1} />

        <PlayerCamera />

        <Suspense fallback={null}>
          <Bvh firstHitOnly>
            <Facility />
          </Bvh>
          <Preload all />
        </Suspense>
      </Canvas>

      {/* Top HUD */}
      <div className="fixed left-4 top-20 z-40 flex flex-wrap items-center gap-2 sm:left-6">
        <Link
          href="/"
          className="border border-accent bg-black/85 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-accent transition-colors hover:bg-accent hover:text-black"
        >
          ← Portfolio
        </Link>
        <span className="border border-border bg-black/80 px-3 py-1.5 font-mono text-[11px] uppercase text-muted">
          Experimental WebGL Facility (Archived v2 Lab)
        </span>
      </div>

      {/* Controls Legend */}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-40 flex w-[92vw] max-w-2xl -translate-x-1/2 flex-wrap justify-center gap-4 border border-border bg-black/80 px-5 py-2.5 font-mono text-[11px] uppercase text-muted backdrop-blur-sm sm:gap-8">
        <span>
          <strong className="text-accent">WASD / ARROWS</strong> Move Drone
        </span>
        <span>
          <strong className="text-accent">DRAG</strong> Orbit Look
        </span>
        <span>
          <strong className="text-accent">CLICK</strong> Inspect Exhibits
        </span>
      </div>
    </div>
  );
}
