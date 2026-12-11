"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Html, Sphere, Cylinder, Text, Octahedron, Torus, Plane, Edges } from "@react-three/drei";
import * as THREE from "three";

import { education } from "@/content/education";
import { awards } from "@/content/awards";
import { certifications } from "@/content/certifications";

const lightGlassMaterial = new THREE.MeshPhysicalMaterial({
  color: "#ffffff",
  metalness: 0.1,
  roughness: 0.1,
  transmission: 0.95,
  transparent: true,
  opacity: 0.6,
  thickness: 2,
});
const brightGoldMaterial = new THREE.MeshStandardMaterial({ color: "#C6FF00", roughness: 0.2, metalness: 1 });
const obsidianMaterial = new THREE.MeshStandardMaterial({ color: "#0a0a0a", roughness: 0.1, metalness: 0.8 });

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

export function HallOfRecognition() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isHtmlVisible = useRoomOcclusion([0, 0, -55], 35);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        if (!isHtmlVisible) return;
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isHtmlVisible]);

  return (
    <group rotation={[0, Math.PI, 0]}>
      <AcademicExcellence position={[0, 4, 5]} isVisible={isHtmlVisible} />
      <AchievementWall position={[12, 6, 0]} searchQuery={searchQuery} isVisible={isHtmlVisible} />
      <CertificationGallery position={[-12, 4, 0]} searchQuery={searchQuery} isVisible={isHtmlVisible} />
      <ProgrammingJourney position={[0, 12, 0]} isVisible={isHtmlVisible} />
      <AmbientParticles count={120} />

      {isHtmlVisible && isSearchOpen && (
        <Html position={[0, 6, -14]} rotation={[0, Math.PI, 0]} transform distanceFactor={5} zIndexRange={[100, 0]}>
          <div className="flex w-[460px] flex-col gap-3 border border-[#C6FF00] bg-[#070809]/95 p-5 text-white">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-sm font-bold text-[#C6FF00]">RECOGNITION SEARCH</h3>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="border border-white/20 px-2 py-0.5 font-mono text-xs text-gray-400"
              >
                ESC
              </button>
            </div>
            <input
              autoFocus
              type="text"
              placeholder="Search awards, certs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onPointerDown={(e) => e.stopPropagation()}
              onKeyDown={(e) => {
                e.stopPropagation();
                if (e.key === "Escape") setIsSearchOpen(false);
              }}
              className="w-full border border-[#C6FF00]/50 bg-black px-3 py-2 font-mono text-xs text-white outline-none"
            />
          </div>
        </Html>
      )}
    </group>
  );
}

function AcademicExcellence({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const [open, setOpen] = useState(false);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
      ref.current.rotation.y += 0.01;
    }
  });

  const edu = education[0];
  if (!edu) return null;

  return (
    <group position={position}>
      <Torus args={[3, 0.05, 16, 64]} position={[0, -3.5, 0]} rotation={[Math.PI / 2, 0, 0]} material={brightGoldMaterial} />
      <group
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
      >
        <Octahedron args={[1.5, 1]} material={lightGlassMaterial}>
          <Edges color="#C6FF00" />
        </Octahedron>
        <pointLight intensity={2} color="#C6FF00" distance={10} />
      </group>
      {isVisible && open && (
        <Html position={[0, 2.5, 0]} rotation={[0, Math.PI, 0]} transform distanceFactor={4}>
          <div className="w-[340px] border border-[#C6FF00] bg-[#070809]/95 p-6 text-center text-white">
            <h4 className="mb-2 font-mono text-xs font-bold uppercase tracking-widest text-[#C6FF00]">
              Academic Record
            </h4>
            <div className="mb-1 text-3xl font-bold text-white">9.54 / 10</div>
            <div className="mb-4 font-mono text-[10px] text-gray-400">TOP 5% OF COHORT</div>
            <div className="mb-2 text-xs font-semibold text-white">{edu.credential}</div>
            <div className="text-[11px] text-gray-400">{edu.institution}</div>
          </div>
        </Html>
      )}
    </group>
  );
}

function AchievementWall({
  position,
  searchQuery,
  isVisible,
}: {
  position: [number, number, number];
  searchQuery: string;
  isVisible: boolean;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const filteredAwards = awards.filter(
    (a) =>
      !searchQuery ||
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.issuer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <group position={position} rotation={[0, -Math.PI / 2, 0]}>
      <Text position={[0, 4, 0]} fontSize={0.6} color="#C6FF00">
        ACHIEVEMENTS
      </Text>
      {filteredAwards.slice(0, 4).map((award, i) => {
        const row = Math.floor(i / 2);
        const col = i % 2;
        const isActive = activeId === award.id;
        return (
          <group
            key={award.id}
            position={[(col - 0.5) * 6, 1 - row * 3, 0.1]}
            onClick={(e) => {
              e.stopPropagation();
              setActiveId(isActive ? null : award.id);
            }}
          >
            <Box args={[5, 2, 0.2]} material={obsidianMaterial}>
              <Edges color={isActive ? "#C6FF00" : "#333"} />
            </Box>
            {isVisible && (
              <Html position={[0, 0, 0.11]} transform distanceFactor={5} zIndexRange={[100, 0]}>
                <div className="flex h-[110px] w-[280px] cursor-pointer flex-col items-center justify-center p-3 text-center">
                  <div className="mb-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#C6FF00]">
                    {award.issuer}
                  </div>
                  <div className="text-sm font-bold text-white">{award.title}</div>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

function CertificationGallery({
  position,
  searchQuery,
  isVisible,
}: {
  position: [number, number, number];
  searchQuery: string;
  isVisible: boolean;
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const filteredCerts = certifications.filter(
    (c) =>
      !searchQuery ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.issuer.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      {filteredCerts.slice(0, 6).map((cert, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        const x = (col - 1) * 5;
        const y = 3 - row * 5;
        const isActive = activeId === cert.id;
        return (
          <group
            key={cert.id}
            position={[x, y, 0]}
            onClick={(e) => {
              e.stopPropagation();
              setActiveId(isActive ? null : cert.id);
            }}
          >
            <Cylinder args={[1.5, 1.5, 3.5, 24]} position={[0, 0, 0]} material={obsidianMaterial} />
            <Cylinder args={[1.6, 1.6, 0.2, 24]} position={[0, -1.8, 0]} material={brightGoldMaterial} />
            <Cylinder args={[1.6, 1.6, 0.2, 24]} position={[0, 1.8, 0]} material={brightGoldMaterial} />
            <AnimatedArtifact issuer={cert.issuer.toLowerCase()} isActive={isActive} />
            {isVisible && (
              <Html position={[0, -2.5, 0]} transform distanceFactor={5}>
                <div className="w-[200px] border border-[#C6FF00]/50 bg-black/90 p-2.5 text-center">
                  <div className="mb-1 font-mono text-[9px] font-bold uppercase tracking-widest text-[#C6FF00]">
                    {cert.issuer}
                  </div>
                  <div className="truncate text-xs font-bold text-white">{cert.title}</div>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

function AnimatedArtifact({ issuer, isActive }: { issuer: string; isActive: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y += isActive ? 0.05 : 0.01;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: isActive ? "#ffffff" : "#C6FF00",
        emissive: isActive ? "#C6FF00" : "#000000",
        emissiveIntensity: isActive ? 0.8 : 0,
        wireframe: issuer.includes("cisco"),
      }),
    [isActive, issuer],
  );

  return (
    <group ref={ref}>
      {issuer.includes("red hat") ? (
        <Box args={[1, 1.5, 1]} material={material} />
      ) : issuer.includes("cisco") ? (
        <Sphere args={[0.8, 16, 16]} material={material} />
      ) : issuer.includes("ibm") ? (
        <Octahedron args={[0.8, 0]} material={material} />
      ) : issuer.includes("google") ? (
        <Cylinder args={[0, 0.8, 1.2, 4]} material={material} />
      ) : (
        <Plane args={[1, 1.5]} material={material} />
      )}
    </group>
  );
}

function ProgrammingJourney({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  const algos = ["Arrays", "Strings", "Trees", "Graphs", "Dynamic Programming", "Greedy", "Binary Search", "Backtracking"];
  return (
    <group position={position}>
      {algos.map((algo, i) => {
        const phi = Math.acos(-1 + (2 * i) / algos.length);
        const theta = Math.sqrt(algos.length * Math.PI) * phi;
        const x = 12 * Math.cos(theta) * Math.sin(phi);
        const z = 12 * Math.sin(theta) * Math.sin(phi);
        const y = Math.sin(i * 1.3) * 2;
        return (
          <group key={algo} position={[x, y, z]}>
            <Sphere args={[0.12]}>
              <meshBasicMaterial color="#C6FF00" />
            </Sphere>
            {isVisible && (
              <Html position={[0, -0.5, 0]} rotation={[0, Math.PI, 0]} transform distanceFactor={15}>
                <div className="whitespace-nowrap border border-[#C6FF00]/40 bg-black/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#C6FF00]">
                  {algo}
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

function AmbientParticles({ count }: { count: number }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((state) => {
    if (meshRef.current) {
      for (let i = 0; i < count; i++) {
        const t = state.clock.elapsedTime * 0.1 + i;
        dummy.position.set(
          ((Math.sin(t) * 20) % 40) - 20,
          (Math.cos(t * 1.5) * 15 + 15) % 15,
          ((Math.sin(t * 0.5) * 30) % 30) - 15,
        );
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
      }
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });
  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.02, 4, 4]} />
      <meshBasicMaterial color="#C6FF00" transparent opacity={0.45} />
    </instancedMesh>
  );
}
