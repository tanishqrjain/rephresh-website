"use client"; // CRITICAL: This line is required for client-side libraries like @react-three/fiber

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particleCount = 2000;
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      // Create a sphere shape by calculating random distance and angles
      const r = 5 + Math.random() * 5; // Distance from center
      const theta = Math.random() * 2 * Math.PI; // Horizontal angle
      const phi = Math.acos((Math.random() * 2) - 1); // Vertical angle

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [particleCount]);

  useFrame((state) => {
    if (pointsRef.current) {
      // Rotation for a subtle animation effect
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.075;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        // UPDATED: Changed color from cyan to dark, deep green (H:140, S:50%, L:30%)
        color="hsl(140, 50%, 30%)" 
        size={0.1}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

const ParticlesBackground = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        className="w-full h-full"
      >
        <ambientLight intensity={0.5} />
        <AnimatedParticles />
      </Canvas>
    </div>
  );
};

export default ParticlesBackground;