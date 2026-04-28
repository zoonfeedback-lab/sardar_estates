'use client';

import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Button } from '@/components/ui/Button';
import { BuildingModel } from '@/components/canvas/BuildingModel';

export function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-sardar-black overflow-hidden flex items-center pt-20" id="residences">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-sardar-black via-sardar-black/80 to-transparent z-10 pointer-events-none" />
      
      <div className="container relative z-20 mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
        
        {/* Content Left */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-white mb-6">
              Luxury High-Rise <br />
              Living at <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-sardar-gray">7,500 FT</span>
            </h1>
            <p className="text-lg md:text-xl text-sardar-gray mb-10 max-w-xl">
              Where nature, comfort & investment meet. Discover Sky Residency Khanspur by Sardar Estate.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="grid grid-cols-2 gap-4 mb-10"
          >
            {[
              { label: 'Annual Rental Yield', value: '15-20%' },
              { label: 'Down Payment', value: '30%' },
              { label: 'Payment Plan', value: '2 Years' },
              { label: 'Possession', value: '1 Year' }
            ].map((stat, i) => (
              <div key={i} className="border-l border-sardar-navy-light pl-4">
                <div className="text-2xl font-semibold text-white">{stat.value}</div>
                <div className="text-sm text-sardar-gray">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg">Explore Residences</Button>
            <Button variant="secondary" size="lg">Book Now</Button>
          </motion.div>
        </div>
      </div>

      {/* 3D Canvas Right */}
      <div className="absolute inset-0 lg:left-1/2 lg:w-1/2 h-full z-0">
        <Canvas shadows dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[5, 2, 8]} fov={45} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <Suspense fallback={null}>
            <BuildingModel />
            <Environment preset="city" />
            <EffectComposer>
              <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} />
            </EffectComposer>
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}
