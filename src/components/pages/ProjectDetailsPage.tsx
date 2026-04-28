'use client';

import { Suspense, lazy, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCheckCircle, FiMapPin, FiPhoneCall } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { create } from 'zustand';
import { clsx } from 'clsx';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';

const HeroVisual3D = lazy(() => import('@/components/project-details/ProjectVisuals').then((m) => ({ default: m.HeroVisual3D })));
const SpecsVisual3D = lazy(() => import('@/components/project-details/ProjectVisuals').then((m) => ({ default: m.SpecsVisual3D })));
const FloorPlanVisual3D = lazy(() =>
  import('@/components/project-details/ProjectVisuals').then((m) => ({ default: m.FloorPlanVisual3D }))
);

gsap.registerPlugin(ScrollTrigger);

type PlanTab = 'typeA' | 'typeB';
type PaymentKey = 'booking' | 'monthly' | 'semiAnnual';

interface ProjectUiState {
  activePlanTab: PlanTab;
  openPayment: PaymentKey | null;
  setPlanTab: (tab: PlanTab) => void;
  togglePayment: (key: PaymentKey) => void;
}

const useProjectUiStore = create<ProjectUiState>((set) => ({
  activePlanTab: 'typeA',
  openPayment: 'booking',
  setPlanTab: (tab) => set({ activePlanTab: tab }),
  togglePayment: (key) => set((s) => ({ openPayment: s.openPayment === key ? null : key })),
}));

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function ProjectDetailsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroCanvasRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const activePlanTab = useProjectUiStore((s) => s.activePlanTab);
  const setPlanTab = useProjectUiStore((s) => s.setPlanTab);
  const openPayment = useProjectUiStore((s) => s.openPayment);
  const togglePayment = useProjectUiStore((s) => s.togglePayment);

  useEffect(() => {
    if (!heroRef.current || !heroTextRef.current || !heroCanvasRef.current || !mapRef.current) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        heroTextRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power2.out', delay: 0.2 }
      );

      gsap.to(heroCanvasRef.current, {
        scale: 1.08,
        y: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        mapRef.current.querySelectorAll('[data-route]'),
        { strokeDasharray: 300, strokeDashoffset: 300, opacity: 0.4 },
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.2,
          scrollTrigger: {
            trigger: mapRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => context.revert();
  }, []);

  const paymentItems = useMemo(
    () => [
      { key: 'booking' as const, title: 'Booking Percentage', detail: '30% at booking to lock your preferred inventory.' },
      { key: 'monthly' as const, title: 'Monthly Installments', detail: '24 monthly installments aligned with construction milestones.' },
      { key: 'semiAnnual' as const, title: 'Semi-Annual Payments', detail: 'Two structured semi-annual payments for flexible liquidity planning.' },
    ],
    []
  );

  return (
    <main className="bg-sardar-black text-white">
      <Navbar />

      <section
        id="project-intro"
        ref={heroRef}
        className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sardar-black via-sardar-black to-sardar-navy pt-28"
      >
        <div ref={heroCanvasRef} className="absolute inset-0 opacity-75">
          <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-sardar-black to-sardar-navy" />}>
            <HeroVisual3D />
          </Suspense>
        </div>
        <div className="container relative z-10 mx-auto flex min-h-[84vh] items-center px-6 md:px-12">
          <div ref={heroTextRef} className="max-w-3xl">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mb-4 text-sm uppercase tracking-[0.18em] text-sardar-gray"
            >
              Sardar Estate
            </motion.p>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-4xl font-semibold leading-tight md:text-6xl"
            >
              Sky Residency Khanspur
            </motion.h1>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-4 text-2xl text-sardar-gray md:text-3xl"
            >
              Luxury High-Rise Living at 7,500 FT
            </motion.p>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-3 text-base text-[#D4D4D8] md:text-lg"
            >
              Where nature, comfort & investment meet
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.8, delay: 0.65 }}
              className="mt-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {[
                '15-20% Guaranteed Annual Rental Yield',
                '30% Down Payment',
                '2 Years Payment Plan',
                'Possession in 1 Year',
              ].map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white/90">
                  {item}
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.8, delay: 0.75 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button size="lg">Download Brochure</Button>
              <Button variant="secondary" size="lg">
                Book a Visit
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <Section id="project-overview" className="bg-sardar-black py-24">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-3xl font-semibold md:text-4xl"
        >
          Project Overview
        </motion.h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            {['Prime Location', 'Premium Amenities', 'Distinctive Design'].map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-xl border border-white/10 bg-sardar-navy/20 p-5 text-lg"
              >
                {item}
              </motion.div>
            ))}
          </div>
          <div className="space-y-4">
            {['Expansive Layouts', 'Designer Kitchens', 'Spa-inspired Baths'].map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-xl border border-white/10 bg-sardar-navy/20 p-5 text-lg"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-10 rounded-2xl border border-white/10 bg-black/40 p-6">
          <p className="mb-4 text-sm uppercase tracking-wider text-sardar-gray">Residence Mix</p>
          <div className="flex flex-wrap gap-3 text-sm text-white/90">
            {['Studio Suites', '1 & 2 Bed Residences', 'Limited Penthouse Collection'].map((mix) => (
              <span key={mix} className="rounded-full border border-white/15 px-4 py-2">
                {mix}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section id="building-specifications" className="bg-sardar-navy/20 py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Building Specifications</h2>
            <ul className="mt-6 space-y-4 text-sardar-gray">
              {[
                '8-Floor Mixed-Use Building',
                'Commercial + Residential Units',
                'Modern architectural design',
                'Secure and private living',
              ].map((spec) => (
                <li key={spec} className="flex items-start gap-3">
                  <FiCheckCircle className="mt-0.5 text-[#8EA9C1]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-black/40">
            <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-sardar-navy to-sardar-black" />}>
              <SpecsVisual3D />
            </Suspense>
          </div>
        </div>
      </Section>

      <Section id="floor-plans" className="bg-sardar-black py-24">
        <div className="mb-8 flex flex-wrap gap-3">
          {[
            { id: 'typeA' as const, label: 'Type A Residence' },
            { id: 'typeB' as const, label: 'Type B Suite' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setPlanTab(tab.id)}
              className={clsx(
                'rounded-full border px-5 py-2 text-sm transition-all',
                activePlanTab === tab.id
                  ? 'border-[#8EA9C1] bg-sardar-navy text-white shadow-[0_0_25px_rgba(13,27,42,0.6)]'
                  : 'border-white/20 text-sardar-gray hover:border-white/40 hover:text-white'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-sardar-navy/20">
            <Suspense fallback={<div className="h-full w-full bg-gradient-to-br from-sardar-navy to-sardar-black" />}>
              <FloorPlanVisual3D activeTab={activePlanTab} />
            </Suspense>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
            <h3 className="text-xl font-medium">Availability Snapshot</h3>
            <div className="mt-4 space-y-3 text-sm text-sardar-gray">
              {[
                'Studio — 376 sq.ft — 3 available',
                '1 Bed — 461 sq.ft — 2 available',
                '3 Studio — 878 sq.ft — 2 available',
              ].map((item) => (
                <div key={item} className="rounded-lg border border-white/10 px-3 py-3 text-white/90">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="interior-experience" className="bg-sardar-navy/20 py-24">
        <div className="space-y-12">
          {[
            'Sophisticated Interior Design',
            'High-End Finishes',
            'Secure Living Environment',
          ].map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: idx * 0.05 }}
              className={clsx(
                'grid items-center gap-6 rounded-2xl border border-white/10 bg-black/35 p-6 md:p-8',
                idx % 2 === 0 ? 'md:grid-cols-[1.15fr_1fr]' : 'md:grid-cols-[1fr_1.15fr]'
              )}
            >
              <div className={clsx('h-52 rounded-xl bg-gradient-to-br from-[#111827] to-[#1E293B]', idx % 2 && 'md:order-2')} />
              <div>
                <h3 className="text-2xl font-medium">{item}</h3>
                <p className="mt-3 text-sardar-gray">
                  Crafted to deliver visual elegance and practical comfort with understated, premium materials.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="commercial-inventory" className="bg-sardar-black py-24">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Commercial Inventory</h2>
        <div className="mb-6 grid gap-4 md:grid-cols-2">
          {['Per Sq.Ft Price: 65,000 PKR', 'Payment Plan: 24 Monthly Installments'].map((line) => (
            <div key={line} className="rounded-xl border border-white/10 bg-sardar-navy/25 px-5 py-4 text-white/90">
              {line}
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {['Strategic Location', 'Secure Parking', 'Advanced Security', 'Flexible Commercial Spaces'].map((feature) => (
            <motion.div
              key={feature}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.25 }}
              className="rounded-2xl border border-white/10 bg-black/40 p-5 text-sm text-[#E4E4E7] hover:border-[#8EA9C1]/50"
            >
              {feature}
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="payment-plan" className="bg-sardar-navy/20 py-24">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Payment Plan Details</h2>
        <div className="space-y-4">
          {paymentItems.map((item) => {
            const open = openPayment === item.key;
            return (
              <div key={item.key} className="rounded-xl border border-white/10 bg-black/35">
                <button
                  onClick={() => togglePayment(item.key)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span>{item.title}</span>
                  <span className="text-sardar-gray">{open ? '−' : '+'}</span>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
                  className="overflow-hidden px-5 pb-4 text-sm text-sardar-gray"
                >
                  {item.detail}
                </motion.div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section id="location-deep-dive" className="bg-sardar-black py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Location Deep Dive</h2>
            <ul className="mt-6 space-y-3 text-sardar-gray">
              {['Ring Road Access', 'Rawat GT Road Connection', 'M2 Chakri Interchange', 'Nearby sectors'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <FiMapPin className="text-[#8EA9C1]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            ref={mapRef}
            className="relative h-[360px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0B1220] to-[#101A2A]"
          >
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100">
              <path data-route d="M8 80 C 20 65, 30 40, 55 35 C 75 30, 88 18, 95 12" stroke="#8EA9C1" fill="none" strokeWidth="0.8" />
              <path data-route d="M12 70 C 25 58, 40 53, 55 50 C 77 44, 88 42, 95 36" stroke="#5D7A99" fill="none" strokeWidth="0.65" />
            </svg>
            {[
              { top: '22%', left: '66%', label: 'Ring Road' },
              { top: '42%', left: '48%', label: 'Rawat GT' },
              { top: '65%', left: '31%', label: 'M2 Chakri' },
            ].map((pin) => (
              <div key={pin.label} style={{ top: pin.top, left: pin.left }} className="absolute">
                <span className="absolute -left-3 -top-3 h-6 w-6 animate-ping rounded-full bg-[#6D89A8]/35" />
                <span className="relative block h-3 w-3 rounded-full bg-[#AFC4D9]" />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="final-cta" className="bg-sardar-navy/20 py-28">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#2B3E54] bg-black/45 px-6 py-12 text-center shadow-[0_0_40px_rgba(13,27,42,0.4)]">
          <h2 className="text-3xl font-semibold md:text-5xl">Reserve Your Unit Today</h2>
          <p className="mt-4 text-lg text-sardar-gray">0316 9205409</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button className="animate-pulse">
              <FiPhoneCall className="mr-2" />
              Call Now
            </Button>
            <Button variant="secondary">
              <FaWhatsapp className="mr-2" />
              WhatsApp
            </Button>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
