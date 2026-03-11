'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface FloatingCubeProps {
  position: [number, number, number];
  size: number;
  speed: number;
  opacity?: number;
}

function FloatingCube({ position, size, speed, opacity = 1 }: FloatingCubeProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();
  const initialY = position[1];

  useFrame((state) => {
    if (meshRef.current && !reducedMotion) {
      meshRef.current.position.y = initialY + Math.sin(state.clock.elapsedTime * speed) * 0.1;
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshBasicMaterial
        color="#C4A77D"
        wireframe
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

interface FloatingFrameProps {
  position: [number, number, number];
  size: number;
  speed: number;
}

function FloatingFrame({ position, size, speed }: FloatingFrameProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();
  const initialY = position[1];

  useFrame((state) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.position.y = initialY + Math.sin(state.clock.elapsedTime * speed + 1) * 0.08;
      groupRef.current.rotation.z += 0.001;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(size, size, 0.01)]} />
        <lineBasicMaterial color="#C4A77D" transparent opacity={0.6} />
      </lineSegments>
    </group>
  );
}

export function FloatingElements() {
  return (
    <group>
      <FloatingCube position={[-1.5, 0.5, -1]} size={0.4} speed={0.8} />
      <FloatingCube position={[1.8, -0.3, -0.5]} size={0.6} speed={0.6} opacity={0.5} />
      <FloatingCube position={[-0.5, 1, -1.5]} size={0.3} speed={1} opacity={0.7} />
      <FloatingFrame position={[-0.5, 1, -1.5]} size={0.8} speed={0.7} />
    </group>
  );
}
