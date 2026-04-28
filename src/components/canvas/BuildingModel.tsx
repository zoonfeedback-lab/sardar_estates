'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Box, Edges } from '@react-three/drei';
import * as THREE from 'three';

export function BuildingModel() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle hovering animation is handled by Float
      // Add a slight rotation based on mouse position
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        (state.pointer.x * Math.PI) / 10,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        (state.pointer.y * Math.PI) / 20,
        0.05
      );
    }
  });

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.2}
      floatIntensity={0.5}
      floatingRange={[-0.1, 0.1]}
    >
      <group ref={groupRef} position={[0, -1, 0]}>
        {/* Placeholder for actual GLTF model */}
        <Box args={[2, 6, 2]} position={[0, 3, 0]} castShadow receiveShadow>
          <meshStandardMaterial 
            color="#0D1B2A" 
            roughness={0.1}
            metalness={0.8}
            envMapIntensity={1}
          />
          <Edges scale={1} threshold={15} color="rgba(255,255,255,0.1)" />
        </Box>
        
        {/* Base / Podium */}
        <Box args={[3, 1, 3]} position={[0, 0.5, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#1A2E46" roughness={0.3} metalness={0.5} />
          <Edges scale={1.001} color="rgba(255,255,255,0.05)" />
        </Box>
        
        {/* Environment Lights reflection placeholder */}
        <pointLight position={[2, 4, 2]} intensity={2} color="#0D1B2A" distance={10} />
      </group>
    </Float>
  );
}
