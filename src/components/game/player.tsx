"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// --- CUSTOM HOOK FOR KEYBOARD INPUT ---
function usePlayerControls() {
  const [movement, setMovement] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          setMovement((m) => ({ ...m, forward: true }));
          break;
        case "KeyS":
        case "ArrowDown":
          setMovement((m) => ({ ...m, backward: true }));
          break;
        case "KeyA":
        case "ArrowLeft":
          setMovement((m) => ({ ...m, left: true }));
          break;
        case "KeyD":
        case "ArrowRight":
          setMovement((m) => ({ ...m, right: true }));
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case "KeyW":
        case "ArrowUp":
          setMovement((m) => ({ ...m, forward: false }));
          break;
        case "KeyS":
        case "ArrowDown":
          setMovement((m) => ({ ...m, backward: false }));
          break;
        case "KeyA":
        case "ArrowLeft":
          setMovement((m) => ({ ...m, left: false }));
          break;
        case "KeyD":
        case "ArrowRight":
          setMovement((m) => ({ ...m, right: false }));
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  return movement;
}

// --- COLLISION BOUNDARIES ---
function isPositionValid(x: number, z: number): boolean {
  const buffer = 1.0; 

  // Atrium
  if (x * x + z * z <= Math.pow(20 - buffer, 2)) return true;

  // West Wing (Innovation Lab)
  if (x >= -40 && x <= -15 && z >= -5 + buffer && z <= 5 - buffer) return true;
  if (x >= -70 + buffer && x <= -40 && z >= -15 + buffer && z <= 15 - buffer) return true;

  // East Wing (Server Core)
  if (x >= 15 && x <= 40 && z >= -5 + buffer && z <= 5 - buffer) return true;
  if (x >= 40 && x <= 70 - buffer && z >= -20 + buffer && z <= 20 - buffer) return true;

  // North Wing (Director Office)
  if (z >= -40 && z <= -15 && x >= -5 + buffer && x <= 5 - buffer) return true;
  if (z >= -70 + buffer && z <= -40 && x >= -20 + buffer && x <= 20 - buffer) return true;

  // South Wing (Archives)
  if (z >= 15 && z <= 40 && x >= -5 + buffer && x <= 5 - buffer) return true;
  if (z >= 40 && z <= 70 - buffer && x >= -20 + buffer && x <= 20 - buffer) return true;

  return false;
}

export function PlayerCamera() {
  const { camera, gl } = useThree();
  const { forward, backward, left, right } = usePlayerControls();
  
  // Cinematic State (when examining an exhibit)
  const [isCinematicState, setIsCinematicState] = useState(false);
  const isCinematic = useRef(false);
  const cinematicTarget = useRef(new THREE.Vector3());
  const cinematicLookAt = useRef(new THREE.Vector3());
  
  const isDragging = useRef(false);
  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));

  useEffect(() => {
    // Listen for cinematic navigation events
    const handleNavigate = (e: any) => {
      isCinematic.current = true;
      setIsCinematicState(true);
      cinematicTarget.current.set(e.detail.position[0], e.detail.position[1], e.detail.position[2]);
      cinematicLookAt.current.set(e.detail.lookAt[0], e.detail.lookAt[1], e.detail.lookAt[2]);
    };

    const handleReturn = () => {
      isCinematic.current = false;
      setIsCinematicState(false);
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Only drag on left click (button 0)
      if (e.button === 0) isDragging.current = true;
    };
    
    const handlePointerUp = () => {
      isDragging.current = false;
    };
    
    const handlePointerMove = (e: PointerEvent) => {
      if (isDragging.current && !isCinematic.current) {
        euler.current.setFromQuaternion(camera.quaternion);
        euler.current.y -= e.movementX * 0.004;
        euler.current.x -= e.movementY * 0.004;
        // Clamp vertical look to prevent doing a backflip
        euler.current.x = Math.max(-Math.PI / 2 + 0.05, Math.min(Math.PI / 2 - 0.05, euler.current.x));
        camera.quaternion.setFromEuler(euler.current);
      }
    };

    window.addEventListener('navigate', handleNavigate);
    window.addEventListener('return-to-avatar', handleReturn);
    gl.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp); // window catches if mouse leaves canvas
    window.addEventListener('pointermove', handlePointerMove);

    return () => {
      window.removeEventListener('navigate', handleNavigate);
      window.removeEventListener('return-to-avatar', handleReturn);
      gl.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [camera, gl.domElement]);

  const velocity = useRef(new THREE.Vector3());
  const currentPosition = useRef(new THREE.Vector3(0, 4, 5)); // Start slightly offset in Atrium (Y=4 for eye level)
  const cameraTarget = useRef(new THREE.Vector3());
  const lookAtTarget = useRef(new THREE.Vector3());
  
  const forwardVector = useRef(new THREE.Vector3());
  const rightVector = useRef(new THREE.Vector3());
  const upVector = new THREE.Vector3(0, 1, 0);
  
  const SPEED = 15.0;

  useFrame((_, delta) => {
    // 1. Process Movement (Only if not in cinematic mode)
    if (!isCinematic.current) {
      // Calculate camera-relative movement vectors
      camera.getWorldDirection(forwardVector.current);
      forwardVector.current.y = 0;
      forwardVector.current.normalize();
      
      rightVector.current.crossVectors(forwardVector.current, upVector).normalize();

      velocity.current.set(0, 0, 0);

      if (forward) velocity.current.add(forwardVector.current);
      if (backward) velocity.current.sub(forwardVector.current);
      if (left) velocity.current.sub(rightVector.current);
      if (right) velocity.current.add(rightVector.current);

      if (velocity.current.lengthSq() > 0) {
        velocity.current.normalize();

        const step = SPEED * delta;
        const nextX = currentPosition.current.x + velocity.current.x * step;
        const nextZ = currentPosition.current.z + velocity.current.z * step;

        // Apply Sliding Collisions
        if (isPositionValid(nextX, currentPosition.current.z)) {
          currentPosition.current.x = nextX;
        }
        if (isPositionValid(currentPosition.current.x, nextZ)) {
          currentPosition.current.z = nextZ;
        }
      }
      
      // Move camera directly to the calculated physics position
      camera.position.copy(currentPosition.current);
    }

    // 2. Cinematic Override Logic
    if (isCinematic.current) {
      // Fly to cinematic target
      camera.position.lerp(cinematicTarget.current, delta * 5);
      lookAtTarget.current.lerp(cinematicLookAt.current, delta * 5);
      camera.lookAt(lookAtTarget.current);
    }
  });

  return (
    <>
    </>
  );
}
