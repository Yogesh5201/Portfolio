"use client";

import { Box, Cylinder, MeshReflectorMaterial, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { ProjectExhibits } from "./exhibits";
import { ServerCore } from "./server-core";
import { Archives } from "./archives";
import { HallOfRecognition } from "./hall-of-recognition";

// --- PREMIUM MATERIALS ---
const wallMaterial = new THREE.MeshStandardMaterial({ color: "#e2e8f0", roughness: 0.1, metalness: 0.2 }); // Glossy white Apple-style
const wallDarkMaterial = new THREE.MeshStandardMaterial({ color: "#1e293b", roughness: 0.6, metalness: 0.3 }); // Slate gray
const glassMaterial = new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0.1, roughness: 0.05, transmission: 0.95, transparent: true, opacity: 0.8, thickness: 2 });
const floorMaterial = new THREE.MeshStandardMaterial({ color: "#0f172a", roughness: 0.2, metalness: 0.6 }); // Graphite
const ceilingMaterial = new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.8, metalness: 0.1 });
const titaniumMaterial = new THREE.MeshStandardMaterial({ color: "#94a3b8", roughness: 0.4, metalness: 0.8 });

// --- PRISTINE ROOM SHELL (Universal Architecture) ---
export function RoomShell({ 
  position, 
  rotation, 
  children 
}: { 
  position: [number, number, number], 
  rotation: [number, number, number],
  children: React.ReactNode 
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Bright Architectural Light */}
      <pointLight position={[0, 10, 0]} intensity={2.5} color="#ffffff" distance={40} />
      <rectAreaLight width={20} height={20} color="#ffffff" intensity={2} position={[0, 14.5, 0]} rotation={[-Math.PI/2, 0, 0]} />

      <Box args={[30, 0.5, 30]} position={[0, -0.25, 0]} material={wallMaterial} />
      <Box args={[30, 0.5, 30]} position={[0, 15, 0]} material={ceilingMaterial} />
      
      {/* Walls */}
      <Box args={[30, 15, 1]} position={[0, 7.5, -15]} material={wallMaterial} />
      <Box args={[1, 15, 30]} position={[-15, 7.5, 0]} material={wallMaterial} />
      <Box args={[1, 15, 30]} position={[15, 7.5, 0]} material={wallMaterial} />
      
      {/* Front Wall (Glass Entrance) */}
      <Box args={[10, 15, 1]} position={[-10, 7.5, 15]} material={glassMaterial} />
      <Box args={[10, 15, 1]} position={[10, 7.5, 15]} material={glassMaterial} />
      <Box args={[10, 5, 1]} position={[0, 12.5, 15]} material={glassMaterial} />

      {/* Dynamic Exhibits go inside */}
      {children}
    </group>
  );
}

export function Architecture() {
  return (
    <group>
      <Atrium />
      <Corridors />
      
      {/* Universal pristine rooms */}
      <RoomShell position={[-55, 0, 0]} rotation={[0, Math.PI/2, 0]}>
        <ProjectExhibits />
      </RoomShell>
      
      <RoomShell position={[55, 0, 0]} rotation={[0, -Math.PI/2, 0]}>
        <ServerCore />
      </RoomShell>
      
      <RoomShell position={[0, 0, 55]} rotation={[0, Math.PI, 0]}>
        <Archives />
      </RoomShell>
      
      <RoomShell position={[0, 0, -55]} rotation={[0, 0, 0]}>
        <HallOfRecognition />
      </RoomShell>
    </group>
  );
}

function Atrium() {
  return (
    <group position={[0, 0, 0]}>
      {/* Floor - Premium Graphite Reflection */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[20, 64]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={10}
          depthScale={1}
          minDepthThreshold={0.85}
          maxDepthThreshold={1}
          color="#0f172a"
          metalness={0.6}
          roughness={0.15}
          mirror={1}
        />
      </mesh>
      
      {/* Ceiling with skylight */}
      <mesh position={[0, 20, 0]} rotation={[Math.PI / 2, 0, 0]} material={ceilingMaterial}>
        <ringGeometry args={[8, 20, 64]} />
      </mesh>
      <mesh position={[0, 20, 0]} rotation={[Math.PI / 2, 0, 0]} material={glassMaterial}>
        <circleGeometry args={[8, 64]} />
      </mesh>

      {/* Curved walls - White Glossy Panels */}
      <mesh position={[0, 10, 0]} material={wallMaterial}>
        <cylinderGeometry args={[20, 20, 20, 16, 1, true, Math.PI/8, (Math.PI/2) - (Math.PI/4)]} />
      </mesh>
      <mesh position={[0, 10, 0]} material={wallMaterial}>
        <cylinderGeometry args={[20, 20, 20, 16, 1, true, Math.PI/2 + Math.PI/8, (Math.PI/2) - (Math.PI/4)]} />
      </mesh>
      <mesh position={[0, 10, 0]} material={wallMaterial}>
        <cylinderGeometry args={[20, 20, 20, 16, 1, true, Math.PI + Math.PI/8, (Math.PI/2) - (Math.PI/4)]} />
      </mesh>
      <mesh position={[0, 10, 0]} material={wallMaterial}>
        <cylinderGeometry args={[20, 20, 20, 16, 1, true, Math.PI*1.5 + Math.PI/8, (Math.PI/2) - (Math.PI/4)]} />
      </mesh>
      
      {/* Structural Columns (Titanium) */}
      {[0, Math.PI/2, Math.PI, Math.PI*1.5].map((angle, i) => (
        <group key={i} rotation={[0, angle, 0]}>
          <Box args={[2, 20, 2]} position={[19, 10, 8]} material={titaniumMaterial} />
          <Box args={[2, 20, 2]} position={[19, 10, -8]} material={titaniumMaterial} />
        </group>
      ))}
    </group>
  );
}

function Corridors() {
  const buildCorridor = (position: [number, number, number], rotationY: number, color: string) => (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Localized Corridor Light */}
      <pointLight position={[0, 8, 0]} intensity={1.5} color={color} distance={20} />

      <Box args={[10, 0.5, 20]} position={[0, -0.25, 0]} material={floorMaterial} />
      <Box args={[10, 0.5, 20]} position={[0, 10, 0]} material={ceilingMaterial} />
      
      <Box args={[0.5, 10, 20]} position={[-5, 5, 0]} material={glassMaterial} />
      <Box args={[0.5, 10, 20]} position={[5, 5, 0]} material={glassMaterial} />
      
      {/* Guide Strips */}
      <Box args={[0.2, 0.1, 20]} position={[-4, 0, 0]}>
         <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} toneMapped={false} />
      </Box>
      <Box args={[0.2, 0.1, 20]} position={[4, 0, 0]}>
         <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} toneMapped={false} />
      </Box>
    </group>
  );

  return (
    <group>
      {buildCorridor([0, 0, -30], 0, "#ffffff")}
      {buildCorridor([0, 0, 30], 0, "#ffaa00")}
      {buildCorridor([-30, 0, 0], Math.PI/2, "#00f0ff")}
      {buildCorridor([30, 0, 0], Math.PI/2, "#00ff9d")}
    </group>
  );
}
