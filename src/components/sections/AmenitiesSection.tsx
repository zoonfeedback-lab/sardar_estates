'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Section } from '../ui/Section';
import { FiShield, FiWifi, FiCoffee, FiVideo, FiMaximize, FiStar } from 'react-icons/fi';

const amenities = [
  {
    title: '24/7 Security',
    description: 'Round-the-clock surveillance and gated access for your peace of mind.',
    icon: FiShield,
  },
  {
    title: 'Smart Home Ready',
    description: 'Pre-wired and integrated systems for modern, intelligent living.',
    icon: FiWifi,
  },
  {
    title: 'Premium Clubhouse',
    description: 'Exclusive access to our state-of-the-art community clubhouse.',
    icon: FiCoffee,
  },
  {
    title: 'CCTV Monitoring',
    description: 'Comprehensive camera coverage across all public spaces.',
    icon: FiVideo,
  },
  {
    title: 'Spacious Layouts',
    description: 'Generously proportioned rooms designed for maximum comfort.',
    icon: FiMaximize,
  },
  {
    title: 'Luxury Finishes',
    description: 'Imported materials and meticulous attention to every detail.',
    icon: FiStar,
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export const AmenitiesSection = () => {
  return (
    <Section darker id="amenities">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h2 className="text-sm uppercase tracking-widest text-sardar-gold/80 mb-4">
            Unrivaled Lifestyle
          </h2>
          <h3 className="text-4xl md:text-5xl font-light text-white leading-tight">
            Curated amenities for a <span className="font-semibold">premium living experience</span>.
          </h3>
        </motion.div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {amenities.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="group relative p-8 rounded-2xl bg-sardar-navy/30 border border-white/5 hover:border-white/10 transition-colors overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-sardar-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-full bg-black/50 flex items-center justify-center mb-6 border border-white/5 group-hover:border-sardar-gold/30 transition-colors duration-500">
                <item.icon className="w-5 h-5 text-sardar-gold" />
              </div>
              <h4 className="text-xl font-medium text-white mb-3">{item.title}</h4>
              <p className="text-gray-400 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
};
