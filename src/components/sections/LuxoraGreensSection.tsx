'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import * as THREE from 'three';

const TerrainModel = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group rotation={[-Math.PI / 2.5, 0, 0]}>
      <mesh ref={meshRef} receiveShadow>
        {/* Placeholder for complex terrain, using a subdivided plane displaced by noise in a real scenario */}
        <planeGeometry args={[20, 20, 32, 32]} />
        <meshStandardMaterial 
          color="#0D1B2A" 
          wireframe 
          transparent 
          opacity={0.3}
          emissive="#0D1B2A"
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* Abstract floating "villas" */}
      {Array.from({ length: 15 }).map((_, i) => {
        const x = (Math.random() - 0.5) * 15;
        const y = (Math.random() - 0.5) * 15;
        const z = Math.random() * 0.5;
        return (
          <mesh key={i} position={[x, y, z]}>
            <boxGeometry args={[0.3, 0.3, 0.3]} />
            <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.8} />
          </mesh>
        );
      })}
    </group>
  );
};

export const LuxoraGreensSection = () => {
  return (
    <Section id="luxora" className="bg-sardar-navy/20 relative min-h-screen flex items-center">
      {/* Background 3D Canvas */}
      <div className="absolute inset-0 z-0 opacity-60 mix-blend-screen pointer-events-none">
        <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
          <ambientLight intensity={0.2} />
          <TerrainModel />
        </Canvas>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="inline-block border border-sardar-gold/50 text-sardar-gold px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Upcoming Project
            </div>
            <h2 className="text-6xl md:text-8xl font-light text-white mb-6 tracking-tight">
              Luxora <br />
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sardar-gold to-white">
                Greens
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
              Experience the harmony of nature and modern architecture. A premium eco-living sanctuary currently in development.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors">
                Register Interest
              </button>
              <button className="px-8 py-4 bg-transparent text-white border border-white/30 rounded-full hover:bg-white/10 transition-colors">
                View Concept
              </button>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Overlay gradient for smooth blending */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-0" />
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent z-0" />
    </Section>
  );
};
