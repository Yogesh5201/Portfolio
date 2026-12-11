"use client";

import { useRef, useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { CameraControls, Ring, Text } from "@react-three/drei";
import * as THREE from "three";

// A global event system to trigger camera movements
export const navigateTo = (position: [number, number, number], lookAt: [number, number, number]) => {
  window.dispatchEvent(new CustomEvent('navigate', { detail: { position, lookAt } }));
};

export function NavigationSystem() {
  const controlsRef = useRef<CameraControls>(null);
  const { camera } = useThree();

  useEffect(() => {
    // Initial camera setup
    if (controlsRef.current) {
      controlsRef.current.setLookAt(0, 5, 20, 0, 5, 0, false);
    }

    const handleNavigate = (e: any) => {
      const { position, lookAt } = e.detail;
      if (controlsRef.current) {
        controlsRef.current.setLookAt(
          position[0], position[1], position[2],
          lookAt[0], lookAt[1], lookAt[2],
          true // animate
        );
      }
    };

    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  return (
    <CameraControls 
      ref={controlsRef}
      makeDefault 
      minDistance={1}
      maxDistance={100}
      maxPolarAngle={Math.PI / 2 - 0.1} // Prevent looking completely under the floor
      mouseButtons={{
        left: 1, // ACTION.ROTATE
        middle: 0, // ACTION.NONE
        right: 0, // ACTION.NONE (Disable panning to keep them on the path)
        wheel: 8, // ACTION.DOLLY
      }}
      touches={{
        one: 32, // ACTION.TOUCH_ROTATE
        two: 1024, // ACTION.TOUCH_DOLLY
        three: 0
      }}
    />
  );
}

// A glowing waypoint on the floor
export function Waypoint({ position, lookAt, label }: { position: [number, number, number], lookAt: [number, number, number], label: string }) {
  return (
    <group position={position}>
      {/* Floor Ring */}
      <Ring 
        args={[1.5, 1.8, 32]} 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.1, 0]}
        onClick={(e) => {
          e.stopPropagation();
          navigateTo([position[0], position[1] + 5, position[2]], lookAt);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "default";
        }}
      >
        <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={2} transparent opacity={0.8} />
      </Ring>
      
      {/* Floating Label */}
      <Text 
        position={[0, 1.5, 0]} 
        fontSize={0.5} 
        color="#ffffff" 
        anchorX="center" 
        anchorY="middle"
        outlineWidth={0.05}
        outlineColor="#000000"
      >
        {label}
      </Text>
    </group>
  );
}
