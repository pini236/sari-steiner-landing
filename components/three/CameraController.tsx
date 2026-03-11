'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function CameraController() {
  const { camera } = useThree();
  const reducedMotion = useReducedMotion();
  const mouse = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    if (!reducedMotion) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [reducedMotion]);

  useFrame(() => {
    if (reducedMotion) return;

    const dampingFactor = 0.05;
    target.current.x += (mouse.current.x * 0.05 - target.current.x) * dampingFactor;
    target.current.y += (mouse.current.y * 0.05 - target.current.y) * dampingFactor;

    const maxRotation = Math.PI / 60;
    camera.rotation.y = -target.current.x * maxRotation;
    camera.rotation.x = target.current.y * maxRotation;
  });

  return null;
}
