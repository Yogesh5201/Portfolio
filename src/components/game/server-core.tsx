"use client";

import { useState, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Html, Edges, Text } from "@react-three/drei";
import * as THREE from "three";

import { skills } from "@/content/skills";
import type { SkillCategory } from "@/content/types";

const obsidianMaterial = new THREE.MeshStandardMaterial({ color: "#0a0a0a", roughness: 0.1, metalness: 0.8 });
const glassMaterial = new THREE.MeshPhysicalMaterial({
  color: "#ffffff",
  metalness: 0.1,
  roughness: 0.1,
  transmission: 0.95,
  transparent: true,
  opacity: 0.6,
  thickness: 2,
});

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

const RACK_SLOTS: { pos: [number, number, number]; rot: number }[] = [
  { pos: [-13, 4, -8], rot: Math.PI / 2 },
  { pos: [-13, 4, 0], rot: Math.PI / 2 },
  { pos: [-13, 4, 8], rot: Math.PI / 2 },
  { pos: [13, 4, -8], rot: -Math.PI / 2 },
  { pos: [13, 4, 0], rot: -Math.PI / 2 },
  { pos: [13, 4, 8], rot: -Math.PI / 2 },
  { pos: [0, 4, -13], rot: 0 },
];

export function ServerCore() {
  const isHtmlVisible = useRoomOcclusion([55, 0, 0], 35);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <group>
      <pointLight position={[0, 10, 0]} color="#C6FF00" intensity={1} distance={30} />
      <pointLight position={[0, 2, 0]} color="#5865FF" intensity={0.6} distance={20} />

      {skills.slice(0, RACK_SLOTS.length).map((cat, i) => {
        const slot = RACK_SLOTS[i]!;
        return (
          <ServerRack
            key={cat.id}
            category={cat}
            position={slot.pos}
            rotationY={slot.rot}
            isVisible={isHtmlVisible}
            isActive={activeCategory === cat.id}
            onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
          />
        );
      })}

      <Text position={[0, 10, -14.9]} fontSize={0.8} color="#C6FF00">
        SERVER CORE
      </Text>
    </group>
  );
}

function ServerRack({
  category,
  position,
  rotationY,
  isVisible,
  isActive,
  onClick,
}: {
  category: SkillCategory;
  position: [number, number, number];
  rotationY: number;
  isVisible: boolean;
  isActive: boolean;
  onClick: () => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const color = isActive ? "#C6FF00" : hovered ? "#5865FF" : "#333333";

  return (
    <group ref={ref} position={position} rotation={[0, rotationY, 0]}>
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerEnter={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerLeave={(e) => {
          e.stopPropagation();
          setHovered(false);
        }}
      >
        <boxGeometry args={[4.2, 8.2, 2.5]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      <Box args={[4, 8, 2]} material={obsidianMaterial}>
        <Edges color={color} />
      </Box>

      <Box args={[3.8, 7.8, 0.1]} position={[0, 0, 1.05]} material={glassMaterial} />

      <Text position={[0, 3.5, 1.15]} fontSize={0.2} color={color} anchorX="center">
        {category.label.toUpperCase()}
      </Text>

      {category.items.map((_, i) => (
        <group key={i} position={[-1.2 + (i % 4) * 0.8, 2.5 - Math.floor(i / 4) * 0.6, 1.1]}>
          <Box args={[0.5, 0.2, 0.1]}>
            <meshBasicMaterial color={i % 3 !== 0 ? (isActive ? "#C6FF00" : "#5865FF") : "#16191F"} />
          </Box>
        </group>
      ))}

      {(isActive || hovered) && isVisible && (
        <Html position={[0, 0, 1.5]} transform distanceFactor={5} zIndexRange={[100, 0]} pointerEvents="none">
          <div className="pointer-events-none flex w-[340px] flex-col border border-[#C6FF00]/60 bg-black/90 p-5 text-white">
            <div className="mb-3 border-b border-white/15 pb-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#C6FF00]">{category.code}</div>
              <h3 className="text-lg font-bold uppercase">{category.label}</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#C6FF00]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
