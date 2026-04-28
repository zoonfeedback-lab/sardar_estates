'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import * as THREE from 'three';

const FloorPlanModel = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating animation
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base Floor */}
      <mesh receiveShadow position={[0, -0.5, 0]}>
        <boxGeometry args={[8, 0.2, 6]} />
        <meshStandardMaterial color="#1a202c" roughness={0.7} />
      </mesh>

      {/* Walls */}
      <mesh position={[-3.9, 0, 0]}>
        <boxGeometry args={[0.2, 1, 6]} />
        <meshStandardMaterial color="#2d3748" roughness={0.5} />
      </mesh>
      <mesh position={[3.9, 0, 0]}>
        <boxGeometry args={[0.2, 1, 6]} />
        <meshStandardMaterial color="#2d3748" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, -2.9]}>
        <boxGeometry args={[8, 1, 0.2]} />
        <meshStandardMaterial color="#2d3748" roughness={0.5} />
      </mesh>
      
      {/* Inner Room Divisions */}
      <mesh position={[-1, 0, 0]}>
        <boxGeometry args={[0.2, 1, 3]} />
        <meshStandardMaterial color="#2d3748" roughness={0.5} transparent opacity={0.8} />
      </mesh>

      {/* Highlighted area (e.g., Living Room) */}
      <mesh position={[1.5, -0.39, 0]}>
        <planeGeometry args={[4, 4]} />
        <meshStandardMaterial color="#d4af37" roughness={0.4} side={THREE.DoubleSide} transparent opacity={0.3} />
        <group rotation={[-Math.PI / 2, 0, 0]} />
      </mesh>
    </group>
  );
};

export const FloorPlanSection = () => {
  return (
    <Section id="floorplans" className="bg-black py-24">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        
        {/* Text Content */}
        <div className="w-full lg:w-1/3 z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-sardar-gold/80 mb-4">
              Intelligent Design
            </h2>
            <h3 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              Interactive <br />
              <span className="font-semibold">Floor Plans</span>
            </h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Explore our meticulously designed layouts. Drag to rotate and zoom to see every detail of your future home.
            </p>

            <div className="space-y-4">
              {['1 Bedroom Apartment', '2 Bedroom Suite', '3 Bedroom Penthouse'].map((plan, i) => (
                <button
                  key={i}
                  className={`w-full text-left px-6 py-4 rounded-xl border transition-all ${
                    i === 1
                      ? 'border-sardar-gold/50 bg-sardar-gold/10 text-white'
                      : 'border-white/10 text-gray-400 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{plan}</span>
                    {i === 1 && <span className="text-xs bg-sardar-gold text-black px-2 py-1 rounded-full">Viewing</span>}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 3D Canvas */}
        <div className="w-full lg:w-2/3 h-[500px] lg:h-[700px] relative rounded-3xl overflow-hidden bg-gradient-to-b from-sardar-navy/20 to-black border border-white/5">
          <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [10, 10, 10], fov: 40 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
              <Environment preset="city" />
              
              <FloorPlanModel />
              
              <ContactShadows position={[0, -1, 0]} opacity={0.4} scale={20} blur={2} far={4} />
              <OrbitControls 
                enablePan={false} 
                minPolarAngle={Math.PI / 4} 
                maxPolarAngle={Math.PI / 2.5}
                minDistance={5}
                maxDistance={15}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>
          </div>
          
          <div className="absolute bottom-6 right-6 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs text-gray-300 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sardar-gold animate-pulse" />
            Interactive 3D View
          </div>
        </div>

      </div>
    </Section>
  );
};
