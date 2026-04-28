'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { FiMapPin, FiNavigation } from 'react-icons/fi';

export const LocationSection = () => {
  return (
    <Section id="location">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Map Visual (Stylized Abstract Map) */}
        <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden bg-sardar-navy border border-white/5 group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
          
          {/* Abstract Routes / Lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.path
              d="M 10 90 Q 30 50 80 20"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <motion.path
              d="M 20 80 Q 50 70 90 40"
              fill="none"
              stroke="rgba(212,175,55,0.3)"
              strokeWidth="0.5"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
          </svg>

          {/* Map Points */}
          <div className="absolute top-[20%] left-[80%] flex flex-col items-center">
            <motion.div 
              initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 1 }}
              className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"
            />
            <span className="text-xs text-white/70 mt-2 font-medium bg-black/50 px-2 py-1 rounded backdrop-blur-sm">City Center</span>
          </div>

          <div className="absolute top-[40%] left-[90%] flex flex-col items-center">
            <motion.div 
              initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ delay: 1.2 }}
              className="w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"
            />
            <span className="text-xs text-white/70 mt-2 font-medium bg-black/50 px-2 py-1 rounded backdrop-blur-sm">Airport</span>
          </div>

          {/* Project Location Pin */}
          <div className="absolute top-[50%] left-[30%] flex flex-col items-center z-10">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.5 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-sardar-gold rounded-full animate-ping opacity-20 scale-150"></div>
                <div className="w-12 h-12 bg-black border-2 border-sardar-gold rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                  <FiMapPin className="text-sardar-gold w-5 h-5" />
                </div>
              </div>
            </motion.div>
            <span className="text-sm text-sardar-gold mt-3 font-semibold tracking-wide bg-black/80 px-3 py-1.5 rounded-full backdrop-blur-md border border-sardar-gold/20">
              Sky Residency
            </span>
          </div>
        </div>

        {/* Content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-widest text-sardar-gold/80 mb-4">
              Strategic Location
            </h2>
            <h3 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
              Connected to the <br />
              <span className="font-semibold">heart of the city</span>.
            </h3>
            <p className="text-gray-400 mb-10 leading-relaxed text-lg">
              Situated in Khanspur's most prestigious district, offering immediate connectivity to major highways, premium commercial hubs, and elite educational institutions.
            </p>

            <div className="space-y-6">
              {[
                { time: '05 MIN', title: 'Main Highway Access', desc: 'Seamless connection to the M2 Motorway.' },
                { time: '10 MIN', title: 'Commercial Hub', desc: 'Central business district and premium retail.' },
                { time: '20 MIN', title: 'International Airport', desc: 'Direct route with no city congestion.' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex items-start gap-6 group"
                >
                  <div className="w-16 h-16 rounded-xl bg-sardar-navy border border-white/5 flex flex-col items-center justify-center shrink-0 group-hover:border-sardar-gold/30 transition-colors">
                    <span className="text-sardar-gold font-bold text-lg leading-none">{item.time.split(' ')[0]}</span>
                    <span className="text-white/50 text-[10px] tracking-wider mt-1">{item.time.split(' ')[1]}</span>
                  </div>
                  <div>
                    <h4 className="text-white text-lg font-medium mb-1 flex items-center gap-2">
                      {item.title}
                      <FiNavigation className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-sardar-gold w-4 h-4" />
                    </h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </Section>
  );
};
