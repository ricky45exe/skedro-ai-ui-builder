"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";

function FloatingComponent({ position, color, speed, size, type }: {
  position: [number, number, number];
  color: string;
  speed: number;
  size: number;
  type: 'distort' | 'wobble';
}) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    mesh.current.position.y += Math.sin(time * speed * 0.5) * 0.005;
    mesh.current.rotation.x += 0.001;
    mesh.current.rotation.y += 0.002;
  });

  return (
    <Float speed={speed * 2} rotationIntensity={1} floatIntensity={1}>
      <Icosahedron ref={mesh} args={[size, 4]} position={position}>
        {type === 'distort' ? (
          <MeshDistortMaterial
            color={color}
            speed={speed}
            distort={0.4}
            radius={1}
            opacity={0.15}
            transparent
            roughness={0.2}
            metalness={0.8}
          />
        ) : (
          <MeshWobbleMaterial
            color={color}
            speed={speed * 2}
            factor={0.4}
            opacity={0.1}
            transparent
            roughness={0.1}
          />
        )}
      </Icosahedron>
    </Float>
  );
}

export function FloatingBackground() {
  const objects = useMemo(() => {
    return [
      { position: [-6, 3, -2] as [number, number, number], color: "#F3EFE0", speed: 1.2, size: 1.5, type: 'distort' as const },
      { position: [8, -4, 0] as [number, number, number], color: "#FAF9F6", speed: 0.8, size: 2, type: 'wobble' as const },
      { position: [0, 5, -5] as [number, number, number], color: "#F9FAFB", speed: 1.5, size: 1, type: 'distort' as const },
      { position: [-10, -5, -3] as [number, number, number], color: "#E5E7EB", speed: 0.5, size: 2.5, type: 'wobble' as const },
      { position: [5, 2, -1] as [number, number, number], color: "#FFFFFC", speed: 1.1, size: 0.8, type: 'distort' as const },
    ];
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none transition-opacity duration-1000">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#fff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#F3EFE0" />
        <spotLight position={[0, 15, 0]} angle={0.3} penumbra={1} intensity={2} />
        {objects.map((obj, i) => (
          <FloatingComponent key={i} {...obj} />
        ))}
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-offwhite via-transparent to-brand-cream opacity-40 pointer-events-none" />
    </div>
  );
}
