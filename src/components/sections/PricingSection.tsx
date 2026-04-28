'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../ui/Section';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const pricingPlans = [
  {
    name: "Executive Suite",
    price: "From PKR 150k",
    description: "Perfect for young professionals and smart investors.",
    features: [
      "1 Bedroom & 1 Bath",
      "Smart Home Integration",
      "City Skyline View",
      "1 Parking Spot",
      "Access to Gym & Pool"
    ],
    highlighted: false
  },
  {
    name: "Luxury Residence",
    price: "From PKR 280k",
    description: "The ideal balance of space, luxury, and comfort.",
    features: [
      "2-3 Bedrooms & 2 Baths",
      "Premium Finishes",
      "Panoramic Corner Views",
      "2 Parking Spots",
      "Full Clubhouse Access",
      "Private Balcony"
    ],
    highlighted: true
  },
  {
    name: "The Penthouse",
    price: "From PKR 850k",
    description: "Unrivaled luxury at the pinnacle of Sky Residency.",
    features: [
      "4 Bedrooms & 4.5 Baths",
      "Private Elevator Access",
      "Rooftop Terrace & Pool",
      "Bespoke Interior Design",
      "3 VIP Parking Spots",
      "24/7 Concierge Service"
    ],
    highlighted: false
  }
];

export const PricingSection = () => {
  return (
    <Section id="pricing" darker>
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm uppercase tracking-widest text-sardar-gold/80 mb-4">
            Investment Opportunities
          </h2>
          <h3 className="text-4xl md:text-5xl font-light text-white mb-6 leading-tight">
            Secure your <span className="font-semibold">legacy today</span>.
          </h3>
          <p className="text-gray-400 text-lg">
            Flexible payment plans and unparalleled ROI. Choose the configuration that perfectly aligns with your lifestyle and investment goals.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {pricingPlans.map((plan, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className={`relative rounded-3xl p-10 overflow-hidden border transition-transform duration-500 hover:-translate-y-2 ${
              plan.highlighted 
                ? 'bg-gradient-to-b from-sardar-navy to-black border-sardar-gold/50' 
                : 'bg-black border-white/5'
            }`}
          >
            {plan.highlighted && (
              <div className="absolute top-0 right-0 bg-sardar-gold text-black text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-bl-xl z-10">
                Most Popular
              </div>
            )}
            
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-sardar-gold/10 blur-[50px] rounded-full pointer-events-none"></div>

            <div className="relative z-10">
              <h4 className="text-2xl font-light text-white mb-2">{plan.name}</h4>
              <p className="text-gray-400 text-sm h-10 mb-6">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-4xl font-semibold text-white">{plan.price}</span>
              </div>

              <div className="w-full h-px bg-white/10 mb-8"></div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3 text-gray-300">
                    <FiCheck className="text-sardar-gold shrink-0 mt-1" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                plan.highlighted
                  ? 'bg-sardar-gold text-black hover:bg-white'
                  : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
              }`}>
                Download Brochure <FiArrowRight />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
