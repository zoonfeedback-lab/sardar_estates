'use client';

import { Suspense, lazy, useEffect, useMemo, useRef } from 'react';
import { create } from 'zustand';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { clsx } from 'clsx';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

const FloorPlansUnits3D = lazy(() => import('@/components/floor-plans/FloorPlansUnits3D'));

gsap.registerPlugin(ScrollTrigger);

type UnitType = 'studio' | 'oneBed' | 'twoBed' | 'penthouse';
type ViewMode = '3d' | '2d';

interface FloorPlansState {
  unitType: UnitType;
  viewMode: ViewMode;
  setUnitType: (type: UnitType) => void;
  setViewMode: (mode: ViewMode) => void;
}

const useFloorPlansStore = create<FloorPlansState>((set) => ({
  unitType: 'studio',
  viewMode: '3d',
  setUnitType: (type) => set({ unitType: type }),
  setViewMode: (mode) => set({ viewMode: mode }),
}));

const UNIT_CONTENT: Record<
  UnitType,
  {
    name: string;
    area: string;
    availability: string;
    features: string[];
    details: { label: string; value: string }[];
    comparison: { size: string; price: string; bestFor: string };
    planImage: string;
  }
> = {
  studio: {
    name: 'Studio Suite A',
    area: '376 sq.ft',
    availability: '3 units left',
    features: ['Open layout', 'Natural lighting', 'Efficient space usage'],
    details: [
      { label: 'Size (sq.ft)', value: '376' },
      { label: 'Bedrooms', value: 'Studio' },
      { label: 'Bathrooms', value: '1' },
      { label: 'Balcony', value: 'Juliet' },
      { label: 'Kitchen type', value: 'Open Kitchen' },
    ],
    comparison: { size: 'Compact', price: 'Entry Luxury', bestFor: 'Investor / Short Stay' },
    planImage: '/window.svg',
  },
  oneBed: {
    name: '1 Bedroom Residence B',
    area: '461 sq.ft',
    availability: '2 units left',
    features: ['Dedicated bedroom', 'Balanced circulation', 'High daylight frontage'],
    details: [
      { label: 'Size (sq.ft)', value: '461' },
      { label: 'Bedrooms', value: '1' },
      { label: 'Bathrooms', value: '1' },
      { label: 'Balcony', value: 'Private' },
      { label: 'Kitchen type', value: 'Open + Counter' },
    ],
    comparison: { size: 'Mid', price: 'Mid Luxury', bestFor: 'Professionals / Couples' },
    planImage: '/file.svg',
  },
  twoBed: {
    name: '2 Bedroom Family C',
    area: '878 sq.ft',
    availability: '2 units left',
    features: ['Family-focused zoning', 'Natural cross ventilation', 'Efficient circulation'],
    details: [
      { label: 'Size (sq.ft)', value: '878' },
      { label: 'Bedrooms', value: '2' },
      { label: 'Bathrooms', value: '2' },
      { label: 'Balcony', value: 'Yes' },
      { label: 'Kitchen type', value: 'Semi-Open' },
    ],
    comparison: { size: 'Large', price: 'Premium Luxury', bestFor: 'Family Living' },
    planImage: '/vercel.svg',
  },
  penthouse: {
    name: 'Penthouse Signature',
    area: '1,420 sq.ft',
    availability: 'Limited collection',
    features: ['Elevated views', 'Statement interiors', 'Private lifestyle zoning'],
    details: [
      { label: 'Size (sq.ft)', value: '1,420' },
      { label: 'Bedrooms', value: '2-3' },
      { label: 'Bathrooms', value: '3' },
      { label: 'Balcony', value: 'Panoramic Terrace' },
      { label: 'Kitchen type', value: 'Designer Island' },
    ],
    comparison: { size: 'Ultra Spacious', price: 'Elite Tier', bestFor: 'Luxury End-User' },
    planImage: '/window.svg',
  },
};

export default function FloorPlansUnitsPage() {
  const unitType = useFloorPlansStore((s) => s.unitType);
  const viewMode = useFloorPlansStore((s) => s.viewMode);
  const setUnitType = useFloorPlansStore((s) => s.setUnitType);
  const setViewMode = useFloorPlansStore((s) => s.setViewMode);
  const heroRef = useRef<HTMLElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);
  const sectionIntroRef = useRef<HTMLDivElement>(null);

  const content = useMemo(() => UNIT_CONTENT[unitType], [unitType]);

  useEffect(() => {
    if (!heroRef.current || !modelWrapRef.current || !sectionIntroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionIntroRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
      );

      gsap.to(heroRef.current, {
        backgroundPositionY: '25%',
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        modelWrapRef.current,
        { y: 50, opacity: 0.4, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: modelWrapRef.current,
            start: 'top 82%',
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
        className="relative min-h-screen overflow-hidden pt-28 [background:radial-gradient(circle_at_20%_10%,rgba(13,27,42,0.55),transparent_35%),linear-gradient(180deg,#0A0A0A_0%,#0D1B2A_100%)]"
      >
        <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="container mx-auto flex min-h-[78vh] items-center px-6 md:px-12">
          <div ref={sectionIntroRef} className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="text-4xl font-semibold md:text-6xl"
            >
              Explore Our Residences
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="mt-4 text-lg text-sardar-gray md:text-2xl"
            >
              Smart layouts designed for modern living
            </motion.p>
          </div>
        </div>
      </section>

      <Section id="unit-selector" className="bg-sardar-black py-16">
        <div className="flex flex-wrap gap-3">
          {[
            { id: 'studio' as const, label: 'Studio Apartments' },
            { id: 'oneBed' as const, label: '1 Bedroom Apartments' },
            { id: 'twoBed' as const, label: '2 Bedroom Apartments' },
            { id: 'penthouse' as const, label: 'Penthouse Units' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setUnitType(tab.id)}
              className={clsx(
                'rounded-full border px-5 py-2.5 text-sm transition-all',
                unitType === tab.id
                  ? 'border-[#7E9AB4] bg-sardar-navy text-white shadow-[0_0_25px_rgba(13,27,42,0.75)]'
                  : 'border-white/15 text-sardar-gray hover:border-white/40 hover:text-white'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </Section>

      <Section id="main-floor-plan-display" className="bg-sardar-navy/20 py-20">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.35fr]">
          <div className="rounded-2xl border border-white/10 bg-black/45 p-6">
            <h2 className="text-2xl font-semibold">{content.name}</h2>
            <p className="mt-2 text-sardar-gray">{content.area}</p>
            <p className="mt-1 text-sm text-[#CBD5E1]">{content.availability}</p>
            <div className="mt-6 space-y-2">
              {content.features.map((feature) => (
                <div key={feature} className="rounded-lg border border-white/10 px-3 py-2 text-sm text-white/90">
                  {feature}
                </div>
              ))}
            </div>
          </div>

          <div ref={modelWrapRef} className="rounded-2xl border border-white/10 bg-black/45 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-medium">Layout Visualization</h3>
              <div className="inline-flex rounded-full border border-white/15 p-1">
                {(['3d', '2d'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={clsx(
                      'rounded-full px-4 py-1.5 text-xs uppercase tracking-wide transition-colors',
                      viewMode === mode ? 'bg-sardar-navy text-white' : 'text-sardar-gray hover:text-white'
                    )}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {viewMode === '3d' ? (
              <motion.div
                key={`${unitType}-3d`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-[440px] overflow-hidden rounded-xl border border-white/10"
              >
                <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-sardar-navy to-sardar-black" />}>
                  <FloorPlansUnits3D unitType={unitType} />
                </Suspense>
              </motion.div>
            ) : (
              <motion.div
                key={`${unitType}-2d`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative h-[440px] overflow-auto rounded-xl border border-white/10 bg-[#0D1B2A]/40 p-6"
              >
                <img
                  src={content.planImage}
                  alt={`${content.name} 2D plan`}
                  className="mx-auto min-w-[560px] rounded-lg border border-white/10 bg-white/5 p-8"
                />
              </motion.div>
            )}
          </div>
        </div>
      </Section>

      <Section id="unit-details-grid" className="bg-sardar-black py-20">
        <h2 className="mb-8 text-3xl font-semibold">Unit Details</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {content.details.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="rounded-xl border border-white/10 bg-sardar-navy/20 p-4"
            >
              <p className="text-xs uppercase tracking-wider text-sardar-gray">{item.label}</p>
              <p className="mt-2 text-lg">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="availability-snapshot" className="bg-sardar-navy/20 py-20">
        <h2 className="mb-6 text-3xl font-semibold">Availability Snapshot</h2>
        <div className="overflow-hidden rounded-xl border border-white/10">
          {[
            'Studio — 376 sq.ft — 3 Available',
            '1 Bed — 461 sq.ft — 2 Available',
            '3 Studio — 878 sq.ft — 2 Available',
          ].map((row) => (
            <div key={row} className="border-b border-white/10 bg-black/30 px-5 py-4 text-sm text-white/90 last:border-b-0 hover:bg-sardar-navy/35">
              {row}
            </div>
          ))}
        </div>
      </Section>

      <Section id="comparison" className="bg-sardar-black py-20">
        <h2 className="mb-8 text-3xl font-semibold">Unit Comparison</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: 'Studio', size: '376 sq.ft', price: 'Entry Luxury', bestFor: 'Investor / Short Stay' },
            { title: '1 Bed', size: '461 sq.ft', price: 'Mid Luxury', bestFor: 'Professional / Couple' },
            { title: '2 Bed', size: '878 sq.ft', price: 'Premium Luxury', bestFor: 'Family Living' },
          ].map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border border-white/10 bg-sardar-navy/20 p-6"
            >
              <h3 className="text-xl font-medium">{card.title}</h3>
              <div className="mt-4 space-y-2 text-sm text-sardar-gray">
                <p>Size: <span className="text-white">{card.size}</span></p>
                <p>Price Range: <span className="text-white">{card.price}</span></p>
                <p>Best For: <span className="text-white">{card.bestFor}</span></p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="floor-plans-cta" className="bg-sardar-navy/20 py-24">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#2A3B4F] bg-black/45 p-10 text-center shadow-[0_0_40px_rgba(13,27,42,0.45)]">
          <h2 className="text-3xl font-semibold md:text-5xl">Find Your Perfect Unit Today</h2>
          <p className="mt-3 text-sardar-gray">Schedule a Visit or Get Details</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button className="hover:shadow-[0_0_20px_rgba(13,27,42,0.6)]">Book Visit</Button>
            <Button variant="secondary" className="animate-pulse hover:shadow-[0_0_20px_rgba(13,27,42,0.8)]">
              Contact Sales
            </Button>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
