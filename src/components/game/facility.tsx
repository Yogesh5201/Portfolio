"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { 
  Sphere,
  Torus,
  Float,
  Sparkles,
  Stars,
  Html
} from "@react-three/drei";
import * as THREE from "three";
import { Architecture } from "./architecture";
import { site } from "@/content/site";

export function Facility() {
  return (
    <group>
      <LightingAndBackground />
      <Architecture />
      <AICore position={[0, 5, 0]} />
    </group>
  );
}

function LightingAndBackground() {
  return (
    <>
      {/* Deep Space Background */}
      <color attach="background" args={["#02040a"]} />
      <fogExp2 attach="fog" args={["#02040a", 0.012]} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Global Illumination */}
      <hemisphereLight intensity={0.5} groundColor="#000000" color="#ffffff" />
      <ambientLight intensity={0.3} color="#ffffff" />
      
      {/* Central Core Spotlight */}
      <spotLight 
        position={[0, 19, 0]} 
        angle={1.2} 
        penumbra={1} 
        intensity={3} 
        color="#ffffff" 
        castShadow
      />
    </>
  );
}

function AICore({ position }: { position: [number, number, number] }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (outerRef.current) outerRef.current.rotation.y += delta * 0.1;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x += delta * 0.5;
      ring1Ref.current.rotation.y += delta * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.3;
      ring2Ref.current.rotation.z += delta * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5} position={position}>
      <group 
        onPointerOver={() => setHovered(true)} 
        onPointerOut={() => setHovered(false)}
      >
        {/* Inner Matte Core */}
        <Sphere args={[1.5, 32, 32]}>
          <meshStandardMaterial color={hovered ? "#00f0ff" : "#ffffff"} roughness={0.5} metalness={0.5} />
        </Sphere>
        
        {/* Outer Crystalline Shell */}
        <Sphere ref={outerRef} args={[2, 32, 32]}>
          <meshPhysicalMaterial 
            color="#ffffff" 
            metalness={0.1} 
            roughness={0.05} 
            transmission={1} 
            thickness={2} 
            wireframe={true} 
            transparent 
            opacity={0.3} 
          />
        </Sphere>

        {/* Orbiting Energy Rings */}
        <Torus ref={ring1Ref} args={[3, 0.05, 32, 100]}>
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={hovered ? 4 : 2} toneMapped={false} />
        </Torus>
        <Torus ref={ring2Ref} args={[4, 0.02, 32, 100]} rotation={[Math.PI/2, 0, 0]}>
          <meshStandardMaterial color="#00ff9d" emissive="#00ff9d" emissiveIntensity={hovered ? 4 : 2} toneMapped={false} />
        </Torus>

        {/* Floating Particles */}
        <Sparkles count={200} scale={15} size={4} speed={0.2} opacity={0.5} color="#00f0ff" />

        {/* Diegetic Holographic Panels (Phase 2 Preview) */}
        {hovered && (
          <Html position={[0, 5, 0]} center className="pointer-events-none">
            <div className="flex w-96 flex-col gap-4 rounded-2xl border border-white/20 bg-black/40 p-6 text-white shadow-2xl backdrop-blur-xl transition-all">
              
              <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#00f0ff] bg-black/50 text-xl font-bold text-[#00f0ff]">
                  {site.initials}
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight">{site.name}</h1>
                  <p className="font-mono text-sm text-[#00f0ff]">{site.role}</p>
                </div>
              </div>

              <div>
                <p className="text-sm leading-relaxed text-gray-300">{site.subheadline}</p>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-4 font-mono text-xs text-gray-400">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-[#00ff9d] animate-pulse"></span> SYSTEM ONLINE</span>
                </div>
                <span>v2.0.0 PROMETHEUS</span>
              </div>
              
            </div>
          </Html>
        )}
      </group>
    </Float>
  );
}
