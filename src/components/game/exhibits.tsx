"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Html, Sphere, Torus, Float, Line, Edges, Text } from "@react-three/drei";
import * as THREE from "three";
import { Project } from "@/content/types";
import { getFlagshipProjects } from "@/content/projects";

function useRoomOcclusion(center: [number, number, number], radius: number = 40) {
  const [isVisible, setIsVisible] = useState(false);
  const centerVec = useMemo(() => new THREE.Vector3(...center), [center]);

  useFrame((state) => {
    const dist = state.camera.position.distanceTo(centerVec);
    const shouldBeVisible = dist < radius;
    if (shouldBeVisible !== isVisible) {
      setIsVisible(shouldBeVisible);
    }
  });

  return isVisible;
}

const titaniumMaterial = new THREE.MeshStandardMaterial({ color: "#94a3b8", roughness: 0.4, metalness: 0.8 });
const glassMaterial = new THREE.MeshPhysicalMaterial({
  color: "#ffffff",
  metalness: 0.1,
  roughness: 0.05,
  transmission: 0.95,
  transparent: true,
  opacity: 0.8,
  thickness: 1,
});

export function ProjectExhibits() {
  const isHtmlVisible = useRoomOcclusion([-55, 0, 0], 35);
  const flagships = getFlagshipProjects();

  const positions: [number, number, number][] = [
    [-8, 0, -6],
    [-3, 0, 4],
    [3, 0, 4],
    [8, 0, -6],
  ];

  return (
    <group>
      {flagships.slice(0, 4).map((proj, i) => (
        <ExhibitNode
          key={proj.slug}
          project={proj}
          position={positions[i]!}
          isVisible={isHtmlVisible}
        />
      ))}
    </group>
  );
}

function ExhibitNode({
  project,
  position,
  isVisible,
}: {
  project: Project;
  position: [number, number, number];
  isVisible: boolean;
}) {
  const [active, setActive] = useState(false);
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        if (!active) setActive(true);
      }}
    >
      <Box args={[4, 1, 4]} position={[0, 0.5, 0]} material={titaniumMaterial}>
        <Edges color={hovered || active ? "#C6FF00" : "#333"} />
      </Box>

      <group position={[0, 2.5, 0]}>
        {project.slug === "mednexus" && <MedNexusMetaphor active={active || hovered} />}
        {project.slug === "aura" && <AuraMetaphor active={active || hovered} />}
        {project.slug === "trucklogic" && <TruckLogicMetaphor active={active || hovered} />}
        {project.slug === "atlas-ai" && <AtlasMetaphor active={active || hovered} />}

        {isVisible && !active && hovered && (
          <Text
            position={[0, 2.5, 0]}
            fontSize={0.4}
            color="#C6FF00"
            outlineWidth={0.02}
            outlineColor="#000000"
            anchorX="center"
            anchorY="middle"
          >
            {project.name}
          </Text>
        )}
      </group>

      {isVisible && active && (
        <Html transform position={[0, 3, 0]} distanceFactor={5} scale={0.8} zIndexRange={[100, 0]}>
          <div
            className="flex w-[760px] gap-6 border border-[#C6FF00]/60 bg-[#070809]/90 p-7 text-white shadow-2xl"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <div className="flex flex-1 flex-col justify-between gap-5">
              <div>
                <h2 className="text-3xl font-bold uppercase tracking-tight text-white">{project.name}</h2>
                <p className="mt-1 font-mono text-xs text-[#C6FF00]">{project.tagline}</p>
                <p className="mt-4 text-sm leading-relaxed text-gray-300">{project.description ?? project.summary}</p>
              </div>
              <div>
                <h3 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-gray-500">
                  Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/20 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex w-[280px] flex-col gap-5 border-l border-white/10 pl-6">
              <div className="flex flex-col gap-2">
                {project.links?.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center border border-[#C6FF00] bg-[#C6FF00] py-2.5 font-mono text-xs font-bold uppercase text-black"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActive(false);
                  }}
                  className="border border-red-500/60 py-2 font-mono text-xs uppercase text-red-400 hover:bg-red-500/20"
                >
                  Close Exhibit
                </button>
              </div>
              <div>
                <h3 className="mb-2 font-mono text-[10px] uppercase tracking-widest text-gray-500">
                  Engineering Highlights
                </h3>
                <ul className="flex flex-col gap-2">
                  {project.highlights.slice(0, 3).map((h) => (
                    <li key={h} className="flex gap-2 text-[11px] text-gray-300">
                      <span className="text-[#C6FF00]">{">"}</span> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}

function MedNexusMetaphor({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current && !active) ref.current.rotation.y += delta * 0.25;
  });
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={ref}>
        <Box args={[2.2, 2.2, 0.15]} position={[0, 0, 0]} material={glassMaterial} />
        <Sphere args={[0.65, 24, 24]}>
          <meshStandardMaterial color="#C6FF00" emissive="#C6FF00" emissiveIntensity={1.5} wireframe />
        </Sphere>
      </group>
    </Float>
  );
}

function AuraMetaphor({ active }: { active: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      if (!active) ref.current.rotation.y += delta * 0.4;
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.08);
    }
  });
  return (
    <Float speed={3}>
      <Torus ref={ref} args={[1, 0.08, 16, 64]}>
        <meshStandardMaterial color="#A855F7" emissive="#A855F7" emissiveIntensity={2} wireframe />
      </Torus>
    </Float>
  );
}

function TruckLogicMetaphor({ active }: { active: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current && !active) {
      ref.current.rotation.x += delta * 0.15;
      ref.current.rotation.y += delta * 0.25;
    }
  });
  return (
    <Float speed={1.5}>
      <group ref={ref}>
        <Sphere args={[0.2]} position={[1, 0.8, 0]}>
          <meshStandardMaterial color="#5865FF" emissive="#5865FF" />
        </Sphere>
        <Sphere args={[0.2]} position={[-1, 0.2, 0.8]}>
          <meshStandardMaterial color="#C6FF00" emissive="#C6FF00" />
        </Sphere>
        <Sphere args={[0.2]} position={[0, -0.8, -0.8]}>
          <meshStandardMaterial color="#5865FF" emissive="#5865FF" />
        </Sphere>
        <Line points={[[1, 0.8, 0], [-1, 0.2, 0.8], [0, -0.8, -0.8], [1, 0.8, 0]]} color="#5865FF" lineWidth={1.5} />
      </group>
    </Float>
  );
}

function AtlasMetaphor({ active }: { active: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current && !active) ref.current.rotation.y += delta * 0.35;
  });
  return (
    <Float speed={2.5} rotationIntensity={0.4}>
      <Sphere ref={ref} args={[1, 12, 12]}>
        <meshStandardMaterial color="#C6FF00" emissive="#C6FF00" emissiveIntensity={1.2} wireframe />
      </Sphere>
    </Float>
  );
}
