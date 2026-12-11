import type { Metadata } from "next";
import dynamic from "next/dynamic";

const GameCanvas = dynamic(
  () => import("@/components/game/game-canvas").then((mod) => mod.GameCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[calc(100dvh-3.5rem)] w-full flex-col items-center justify-center bg-canvas font-mono text-xs uppercase tracking-widest text-accent">
        <span className="border border-accent px-4 py-2">
          Initializing WebGL 3D Facility...
        </span>
      </div>
    ),
  },
);

export const metadata: Metadata = {
  title: "3D Facility Lab",
  description:
    "Experimental Three.js / React Three Fiber interactive facility showcasing flagship systems, server core racks, and archives.",
};

export default function LabPage() {
  return (
    <div className="h-[calc(100dvh-3.5rem)] w-full overflow-hidden bg-black">
      <GameCanvas />
    </div>
  );
}
