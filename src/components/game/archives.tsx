import { useRef, useState, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Html, Sphere, Line, Edges, Cylinder, Text, Octahedron } from "@react-three/drei";
import * as THREE from "three";

import { education } from "@/content/education";
import { sortedTimeline } from "@/content/timeline";
import { projects } from "@/content/projects";
import { certifications } from "@/content/certifications";
import { stats } from "@/content/stats";
import { skills } from "@/content/skills";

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

const titaniumMaterial = new THREE.MeshStandardMaterial({ color: "#8a929a", roughness: 0.4, metalness: 0.8 });
const glassMaterial = new THREE.MeshPhysicalMaterial({
  color: "#ffeedd",
  metalness: 0.1,
  roughness: 0.1,
  transmission: 0.95,
  transparent: true,
  opacity: 0.6,
  thickness: 1,
});
const goldGlowMaterial = new THREE.MeshBasicMaterial({ color: "#C6FF00" });

export function Archives() {
  const isHtmlVisible = useRoomOcclusion([0, 0, 55], 35);

  return (
    <group rotation={[0, Math.PI, 0]}>
      <FoundationCrystal position={[-10, 4, -8]} isVisible={isHtmlVisible} />
      <BranchingTimeline position={[0, 4, 0]} isVisible={isHtmlVisible} />
      <LeadershipTerminals position={[10, 3, -8]} isVisible={isHtmlVisible} />
      <EngineeringMindset position={[12, 5, 0]} isVisible={isHtmlVisible} />
      <CertificationGallery position={[-12, 5, 0]} isVisible={isHtmlVisible} />
      <AchievementWall position={[-10, 5, 8]} isVisible={isHtmlVisible} />
      <SkillEvolution position={[10, 5, 8]} isVisible={isHtmlVisible} />
    </group>
  );
}

function FoundationCrystal({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const [open, setOpen] = useState(false);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2;
      ref.current.rotation.y += 0.005;
    }
  });

  const edu = education[0];
  if (!edu) return null;

  return (
    <group position={position}>
      <Cylinder args={[1.5, 2, 2, 8]} position={[0, -2.5, 0]} material={titaniumMaterial} />
      <group
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
      >
        <Octahedron args={[1.5, 0]} material={glassMaterial}>
          <Edges color="#C6FF00" />
        </Octahedron>
        <Sphere args={[0.3]} material={goldGlowMaterial} />
      </group>

      {isVisible && open && (
        <Html position={[0, 3, 0]} transform distanceFactor={4}>
          <div className="w-[380px] border border-[#C6FF00] bg-[#070809]/95 p-6 text-white">
            <h4 className="mb-1 text-xl font-bold text-[#C6FF00]">{edu.institution}</h4>
            <div className="mb-3 font-mono text-xs text-gray-400">
              {edu.credential} | {edu.start}–{edu.end}
            </div>
            {edu.score && <p className="mb-3 text-sm font-bold text-white">{edu.score}</p>}
            {edu.highlights && (
              <ul className="flex flex-col gap-2">
                {edu.highlights.map((hl, i) => (
                  <li key={i} className="border-l-2 border-[#C6FF00]/50 pl-3 text-xs text-gray-300">
                    {hl}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Html>
      )}
    </group>
  );
}

function BranchingTimeline({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  const timelineEvents = sortedTimeline();
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <group position={position}>
      {timelineEvents.map((evt, i) => {
        const x = (i % 2 === 0 ? 3 : -3) + Math.sin(i) * 2;
        const z = -6 + i * 3;
        const y = Math.sin(i * 1.5) * 1.5;
        const pos = new THREE.Vector3(x, y, z);

        const nextX = ((i + 1) % 2 === 0 ? 3 : -3) + Math.sin(i + 1) * 2;
        const nextZ = -6 + (i + 1) * 3;
        const nextY = Math.sin((i + 1) * 1.5) * 1.5;

        return (
          <group key={evt.id}>
            {i < timelineEvents.length - 1 && (
              <Line points={[pos, new THREE.Vector3(nextX, nextY, nextZ)]} color="#C6FF00" opacity={0.35} transparent />
            )}
            <group
              position={pos}
              onClick={(e) => {
                e.stopPropagation();
                setActiveId(activeId === evt.id ? null : evt.id);
              }}
            >
              <Sphere args={[0.3]} material={goldGlowMaterial} />
              <Text position={[0, -0.6, 0]} rotation={[0, Math.PI, 0]} fontSize={0.25} color="#C6FF00" anchorX="center">
                {evt.date}
              </Text>
              {isVisible && activeId === evt.id && (
                <Html position={[0, 1, 0]} rotation={[0, Math.PI, 0]} transform distanceFactor={4}>
                  <div className="w-[300px] border border-[#C6FF00] bg-[#070809]/95 p-4 text-white">
                    <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-[#C6FF00]">{evt.kind}</div>
                    <h3 className="text-base font-bold">{evt.title}</h3>
                    {evt.description && <p className="mt-2 text-xs text-gray-300">{evt.description}</p>}
                  </div>
                </Html>
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}

function LeadershipTerminals({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  const topProjects = projects.slice(0, 3);

  return (
    <group position={position}>
      <Text position={[0, 3, 0]} fontSize={0.6} color="#C6FF00" rotation={[0, -Math.PI / 4, 0]}>
        COMMAND
      </Text>
      {topProjects.map((proj, i) => {
        const x = (i - 1) * 2;
        return (
          <group key={proj.slug} position={[x, 0, x]}>
            <Box args={[1, 1, 1]} position={[0, 0.5, 0]} material={titaniumMaterial} />
            {isVisible && (
              <Html position={[0, 1.8, 0]} transform distanceFactor={5} rotation={[0, -Math.PI / 4, 0]}>
                <div className="w-[200px] border border-[#C6FF00]/40 bg-black/85 p-3 text-white">
                  <div className="font-mono text-[10px] text-[#C6FF00]">{proj.role ?? "ARCHITECT"}</div>
                  <div className="truncate text-xs font-bold">{proj.name}</div>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

function EngineeringMindset({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  return (
    <group position={position} rotation={[0, -Math.PI / 2, 0]}>
      <Text position={[0, 3, 0]} fontSize={0.5} color="#C6FF00">
        PRINCIPLES
      </Text>
      {isVisible && (
        <Html position={[0, 1, 0]} transform distanceFactor={5}>
          <div className="grid w-[540px] grid-cols-2 gap-3 border border-[#C6FF00]/30 bg-black/80 p-4">
            {["Deterministic Core", "Grounded AI", "Zero-Friction Speed", "End-to-End Ownership"].map((p) => (
              <div key={p} className="border border-white/15 bg-[#101216] p-3 text-center">
                <h4 className="font-mono text-xs font-bold text-[#C6FF00]">{p}</h4>
              </div>
            ))}
          </div>
        </Html>
      )}
    </group>
  );
}

function CertificationGallery({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <Text position={[0, 4, 0]} fontSize={0.5} color="#C6FF00">
        CERTIFICATIONS
      </Text>
      {certifications.slice(0, 6).map((cert, i) => {
        const row = Math.floor(i / 3);
        const col = i % 3;
        return (
          <group key={cert.id} position={[(col - 1) * 2, 2 - row * 1.5, 0]}>
            <Cylinder args={[0.5, 0.5, 1, 16]} rotation={[Math.PI / 2, 0, 0]} material={glassMaterial} />
            {isVisible && (
              <Html position={[0, 0, 0.6]} transform distanceFactor={4}>
                <div className="w-[130px] border border-[#C6FF00]/50 bg-black/85 p-2 text-center">
                  <div className="font-mono text-[9px] text-[#C6FF00]">{cert.issuer}</div>
                  <div className="truncate text-[11px] text-white">{cert.title}</div>
                </div>
              </Html>
            )}
          </group>
        );
      })}
    </group>
  );
}

function AchievementWall({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  return (
    <group position={position} rotation={[0, Math.PI / 2, 0]}>
      <Text position={[0, 4, 0]} fontSize={0.5} color="#C6FF00">
        STATS
      </Text>
      {isVisible && (
        <Html position={[0, 1.5, 0]} transform distanceFactor={5}>
          <div className="grid w-[460px] grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="border border-[#C6FF00]/40 bg-black/85 p-4 text-center">
                <div className="text-2xl font-bold text-[#C6FF00]">{s.value}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-gray-300">{s.label}</div>
              </div>
            ))}
          </div>
        </Html>
      )}
    </group>
  );
}

function SkillEvolution({ position, isVisible }: { position: [number, number, number]; isVisible: boolean }) {
  const evolution = skills.map((cat) => cat.items[0] ?? cat.label).reverse();

  return (
    <group position={position} rotation={[0, -Math.PI / 2, 0]}>
      <Text position={[0, 4, 0]} fontSize={0.5} color="#C6FF00">
        CORE STACK
      </Text>
      {evolution.map((skill, i) => (
        <group key={skill} position={[0, 3 - i * 0.5, 0]}>
          <Text position={[-1, 0, 0]} fontSize={0.2} color="#C6FF00" anchorX="right">
            {skill}
          </Text>
          <Sphere args={[0.1]} position={[-0.5, 0, 0]} material={goldGlowMaterial} />
          {i < evolution.length - 1 && (
            <Line
              points={[new THREE.Vector3(-0.5, 0, 0), new THREE.Vector3(-0.5, -0.5, 0)]}
              color="#C6FF00"
              opacity={0.3}
              transparent
            />
          )}
        </group>
      ))}
    </group>
  );
}
