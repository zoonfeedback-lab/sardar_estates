'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';

const AnimatedOrb = () => {
  const sphereRef = useRef<any>(null);

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      sphereRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[1, 64, 64]} scale={2}>
      <MeshDistortMaterial
        color="#0D1B2A"
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
        emissive="#0a1524"
        emissiveIntensity={0.5}
      />
    </Sphere>
  );
};

export const CTASection = () => {
  return (
    <Section className="relative bg-black h-[80vh] flex items-center justify-center overflow-hidden">
      {/* 3D Orb Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 10]} intensity={2} color="#d4af37" />
          <pointLight position={[-10, -10, -10]} intensity={1} color="#ffffff" />
          <AnimatedOrb />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-black/40 backdrop-blur-xl p-12 md:p-20 rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <h2 className="text-5xl md:text-7xl font-light text-white mb-6">
            Ready to elevate <br />
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sardar-gold to-white">
              your standard?
            </span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Join the exclusive community at Sky Residency. Contact our premium real estate advisors for a private consultation.
          </p>
          
          <button className="relative group overflow-hidden rounded-full bg-white text-black px-10 py-5 font-semibold text-lg transition-transform hover:scale-105">
            <span className="relative z-10">Schedule a Private Viewing</span>
            <div className="absolute inset-0 bg-sardar-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
          </button>
        </motion.div>
      </div>
    </Section>
  );
};
