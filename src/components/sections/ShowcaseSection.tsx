'use client';

import React, { useEffect, useRef } from 'react';
import { Section } from '../ui/Section';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight } from 'react-icons/fi';

const projects = [
  {
    title: 'Sky Residency',
    location: 'Khanspur',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80',
    type: 'Luxury Apartments',
  },
  {
    title: 'The Vertex',
    location: 'Downtown',
    image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&q=80',
    type: 'Commercial Plaza',
  },
  {
    title: 'Aura Villas',
    location: 'West End',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80',
    type: 'Signature Villas',
  },
  {
    title: 'Crescent Tower',
    location: 'Business Bay',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80',
    type: 'Mixed Use',
  },
];

export const ShowcaseSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!sectionRef.current || !scrollContainerRef.current) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.showcase-card');
      
      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => `+=${scrollContainerRef.current?.offsetWidth}`,
        },
      });
    }, sectionRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen bg-black overflow-hidden flex flex-col justify-center">
      <div className="container mx-auto px-6 md:px-12 mb-12">
        <h2 className="text-sm uppercase tracking-widest text-sardar-gold/80 mb-4">
          Portfolio
        </h2>
        <h3 className="text-4xl md:text-5xl font-light text-white leading-tight">
          A legacy of <span className="font-semibold">architectural brilliance</span>.
        </h3>
      </div>

      <div ref={scrollContainerRef} className="flex w-[400vw] lg:w-[300vw] h-[60vh]">
        {projects.map((project, idx) => (
          <div 
            key={idx} 
            className="showcase-card w-screen lg:w-[75vw] h-full px-6 md:px-12 flex items-center justify-center"
          >
            <div className="relative w-full h-full rounded-3xl overflow-hidden group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-10 md:p-16 flex justify-between items-end">
                <div>
                  <span className="text-sardar-gold text-sm tracking-widest uppercase mb-3 block">
                    {project.type}
                  </span>
                  <h4 className="text-4xl md:text-6xl text-white font-light mb-2">
                    {project.title}
                  </h4>
                  <p className="text-white/70 text-lg flex items-center gap-2">
                    {project.location}
                  </p>
                </div>
                
                <div className="hidden md:flex w-16 h-16 rounded-full border border-white/20 items-center justify-center backdrop-blur-md group-hover:bg-white group-hover:text-black transition-all cursor-pointer">
                  <FiArrowRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
