'use client';

import { useReducedMotion } from '@/hooks/useReducedMotion';

export function Room() {
  const reducedMotion = useReducedMotion();

  return (
    <group>
      {/* Ambient light */}
      <ambientLight intensity={0.3} color="#F5F1EB" />

      {/* Point light (window) */}
      <pointLight position={[2, 1, -2]} intensity={0.5} color="#F5F1EB" />

      {/* Back wall */}
      <mesh position={[0, 0, -3]}>
        <planeGeometry args={[8, 6]} />
        <meshStandardMaterial color="#3D3428" />
      </mesh>

      {/* Floor plane */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial
          color="#4A4035"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Window light glow */}
      <mesh position={[2, 1, -2.5]}>
        <planeGeometry args={[2, 3]} />
        <meshBasicMaterial
          color="#F5F1EB"
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Vertical accent lines */}
      <mesh position={[-3, 0, -2]}>
        <boxGeometry args={[0.01, 2, 0.01]} />
        <meshBasicMaterial color="#C4A77D" transparent opacity={0.2} />
      </mesh>
      <mesh position={[3, 0, -2]}>
        <boxGeometry args={[0.01, 2, 0.01]} />
        <meshBasicMaterial color="#C4A77D" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}
