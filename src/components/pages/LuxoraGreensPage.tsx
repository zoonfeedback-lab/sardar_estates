'use client';

import { Suspense, lazy, useEffect, useRef } from 'react';
import { create } from 'zustand';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiFeather, FiDroplet, FiCompass, FiHome, FiTrendingUp } from 'react-icons/fi';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

const LuxoraNature3D = lazy(() => import('@/components/luxora/LuxoraNature3D'));

gsap.registerPlugin(ScrollTrigger);

interface LuxoraState {
  selectedPlotId: string | null;
  setSelectedPlotId: (id: string | null) => void;
}

const useLuxoraStore = create<LuxoraState>((set) => ({
  selectedPlotId: null,
  setSelectedPlotId: (id) => set({ selectedPlotId: id }),
}));

export default function LuxoraGreensPage() {
  const selectedPlotId = useLuxoraStore((s) => s.selectedPlotId);
  const setSelectedPlotId = useLuxoraStore((s) => s.setSelectedPlotId);
  const heroRef = useRef<HTMLElement>(null);
  const lifestyleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !lifestyleRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current.querySelectorAll('[data-hero-line]'),
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power2.out' }
      );

      gsap.to(heroRef.current.querySelector('[data-hero-canvas]'), {
        scale: 1.05,
        y: 28,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        lifestyleRef.current.querySelectorAll('[data-lifestyle-image]'),
        { scale: 1.08, opacity: 0.75 },
        {
          scale: 1,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: lifestyleRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-sardar-black text-white">
      <Navbar />

      <section
        ref={heroRef}
        className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sardar-black via-sardar-black to-sardar-navy pt-28"
      >
        <div data-hero-canvas className="absolute inset-0 opacity-80">
          <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-sardar-black to-sardar-navy" />}>
            <LuxoraNature3D mode="hero" />
          </Suspense>
        </div>
        <div className="container relative z-10 mx-auto flex min-h-[82vh] items-center px-6 md:px-12">
          <div className="max-w-3xl rounded-2xl border border-white/10 bg-black/35 p-6 backdrop-blur-sm md:p-8">
            <p data-hero-line className="text-xs uppercase tracking-[0.2em] text-[#6BA78A]">
              Sardar Estate
            </p>
            <h1 data-hero-line className="mt-2 text-4xl font-semibold md:text-6xl">
              Luxora Greens - Retreat Farms
            </h1>
            <p data-hero-line className="mt-4 text-lg text-sardar-gray md:text-2xl">
              Experience Nature, Luxury, and Investment Together
            </p>
          </div>
        </div>
      </section>

      <Section id="overview" className="bg-sardar-black py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-semibold md:text-4xl">Project Overview</h2>
          <p className="mt-5 text-lg leading-relaxed text-sardar-gray">
            A premium retreat farm concept that blends eco-conscious living with long-term investment value. Designed
            for organic surroundings, calm escapes, and capital growth.
          </p>
        </motion.div>
      </Section>

      <Section id="plot-types" className="bg-sardar-navy/20 py-24">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Plot Types</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { type: 'Type A Plot', size: '5 Marla', feature: 'Corner access + open frontage', price: 'Starting from 8.5M' },
            { type: 'Type B Plot', size: '8 Marla', feature: 'Botanical trail proximity', price: 'Starting from 12.0M' },
            { type: 'Type C Plot', size: '10 Marla', feature: 'Lake-side orientation', price: 'Starting from 15.0M' },
          ].map((plot) => (
            <motion.div
              key={plot.type}
              whileHover={{ y: -4, scale: 1.01 }}
              className="rounded-2xl border border-white/10 bg-black/45 p-6 hover:border-[#2E6A53] hover:shadow-[0_0_26px_rgba(15,61,46,0.55)]"
            >
              <h3 className="text-xl font-medium">{plot.type}</h3>
              <p className="mt-3 text-sardar-gray">Size: {plot.size}</p>
              <p className="mt-1 text-sm text-white/90">{plot.feature}</p>
              <p className="mt-4 text-[#82B69C]">{plot.price}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="interactive-map" containerClass="px-0 md:px-0" className="bg-sardar-black py-24">
        <div className="mx-auto mb-8 max-w-6xl px-6 md:px-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Interactive Land Map</h2>
          <p className="mt-3 text-sardar-gray">Hover to inspect plot type, click to focus selected plot.</p>
        </div>
        <div className="h-[520px] w-full border-y border-white/10 bg-black/50">
          <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-sardar-black to-sardar-navy" />}>
            <LuxoraNature3D mode="map" selectedPlotId={selectedPlotId} setSelectedPlotId={setSelectedPlotId} />
          </Suspense>
        </div>
      </Section>

      <Section id="features-amenities" className="bg-sardar-navy/20 py-24">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Features & Amenities</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {[
            { icon: FiFeather, text: 'Organic Farming Area' },
            { icon: FiCompass, text: 'Botanical Trails' },
            { icon: FiDroplet, text: 'Private Lake Access' },
            { icon: FiHome, text: 'Mini Commercial Hub' },
            { icon: FiFeather, text: 'Peaceful Environment' },
          ].map((item, idx) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-xl border border-white/10 bg-black/40 p-5"
            >
              <item.icon className="text-[#5EA286]" />
              <p className="mt-3 text-sm text-white/90">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="lifestyle" className="bg-sardar-black py-24">
        <div ref={lifestyleRef} className="space-y-10">
          {[
            'Peaceful retreat for mindful living',
            'Ideal weekend getaway from city intensity',
            'Strong long-term investment opportunity',
          ].map((line, idx) => (
            <div
              key={line}
              className={clsx(
                'grid items-center gap-6 rounded-2xl border border-white/10 bg-sardar-navy/15 p-6 md:p-8',
                idx % 2 === 0 ? 'md:grid-cols-[1.15fr_1fr]' : 'md:grid-cols-[1fr_1.15fr]'
              )}
            >
              <div data-lifestyle-image className={clsx('h-52 rounded-xl bg-gradient-to-br from-[#0F3D2E] to-[#152A3F]', idx % 2 && 'md:order-2')} />
              <div>
                <h3 className="text-2xl font-medium">{line}</h3>
                <p className="mt-3 text-sardar-gray">
                  Built for residents and investors who want serenity, healthy outdoor spaces, and premium land value.
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="investment-value" className="bg-sardar-navy/20 py-24">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Investment Value</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            'Growing demand for farmhouses in retreat destinations',
            'Long-term land appreciation potential',
            'Strong eco-living trend among premium buyers',
          ].map((item) => (
            <div key={item} className="rounded-xl border border-white/10 bg-black/40 p-6 text-sm text-white/90">
              <FiTrendingUp className="mb-3 text-[#5EA286]" />
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section id="luxora-cta" className="bg-sardar-black py-28">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#2D4D41] bg-sardar-navy/20 p-10 text-center shadow-[0_0_40px_rgba(15,61,46,0.4)]">
          <h2 className="text-3xl font-semibold md:text-5xl">Own Your Piece of Nature</h2>
          <p className="mt-3 text-sardar-gray">Book Your Farm Plot Today</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="secondary" className="hover:shadow-[0_0_24px_rgba(15,61,46,0.6)]">
              Contact Now
            </Button>
            <Button className="animate-pulse hover:shadow-[0_0_24px_rgba(15,61,46,0.7)]">Book Visit</Button>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
