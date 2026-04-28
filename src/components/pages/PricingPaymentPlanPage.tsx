'use client';

import { useEffect, useMemo, useRef } from 'react';
import { create } from 'zustand';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiTrendingUp, FiShield, FiMapPin, FiClock } from 'react-icons/fi';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

type PaymentKey = 'booking' | 'monthly' | 'semiAnnual' | 'final';

interface PricingUiState {
  openItem: PaymentKey | null;
  toggleOpen: (item: PaymentKey) => void;
}

const usePricingUiStore = create<PricingUiState>((set) => ({
  openItem: 'booking',
  toggleOpen: (item) => set((s) => ({ openItem: s.openItem === item ? null : item })),
}));

export default function PricingPaymentPlanPage() {
  const openItem = usePricingUiStore((s) => s.openItem);
  const toggleOpen = usePricingUiStore((s) => s.toggleOpen);
  const heroRef = useRef<HTMLElement>(null);
  const planStepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !planStepsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroRef.current.querySelectorAll('[data-hero-text]'),
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: 'power2.out' }
      );

      gsap.fromTo(
        planStepsRef.current.querySelectorAll('[data-payment-step]'),
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: planStepsRef.current,
            start: 'top 82%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const breakdown = useMemo(
    () => [
      {
        key: 'booking' as const,
        title: 'Booking Amount',
        detail: '30% upfront booking amount secures your selected unit and preferred floor position.',
      },
      {
        key: 'monthly' as const,
        title: 'Monthly Installments',
        detail: 'Remaining amount is split into 24 monthly installments for manageable investor cash flow.',
      },
      {
        key: 'semiAnnual' as const,
        title: 'Semi-Annual Installments',
        detail: 'Semi-annual top-ups are available to reduce monthly burden while maintaining flexibility.',
      },
      {
        key: 'final' as const,
        title: 'Final Payment',
        detail: 'Final settlement is aligned with possession milestone, targeted within 1 year.',
      },
    ],
    []
  );

  const roiData = [
    { year: 'Year 1', value: 15 },
    { year: 'Year 2', value: 18 },
    { year: 'Year 3', value: 20 },
  ];

  return (
    <main className="bg-sardar-black text-white">
      <Navbar />

      <section
        ref={heroRef}
        className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-gradient-to-b from-sardar-black to-sardar-navy pt-28"
      >
        <div className="container mx-auto px-6 text-center md:px-12">
          <h1 data-hero-text className="text-4xl font-semibold md:text-6xl">
            Flexible Payment Plans
          </h1>
          <p data-hero-text className="mx-auto mt-4 max-w-2xl text-lg text-sardar-gray md:text-2xl">
            Designed for smart investors and modern buyers
          </p>
        </div>
      </section>

      <Section id="pricing-overview" className="bg-sardar-black py-20">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Pricing Overview</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: 'Premium Residence', size: '500+ sq.ft', start: 'Starting from 15M+' },
            { title: 'Exclusive Apartment', size: '1000+ sq.ft', start: 'Starting from 30M+' },
            { title: 'Luxury Unit', size: '500+ sq.ft', start: 'Starting from 30M+' },
          ].map((card) => (
            <motion.div
              key={card.title}
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ duration: 0.22 }}
              className="rounded-2xl border border-white/10 bg-sardar-navy/25 p-6 shadow-[0_0_0_rgba(13,27,42,0)] hover:border-[#7292AF] hover:shadow-[0_0_26px_rgba(13,27,42,0.55)]"
            >
              <h3 className="text-xl font-medium">{card.title}</h3>
              <p className="mt-3 text-sardar-gray">{card.size}</p>
              <p className="mt-1 text-white/90">{card.start}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="payment-structure" className="bg-sardar-navy/20 py-20">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Payment Plan Structure</h2>
        <div ref={planStepsRef} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            '30% Down Payment',
            '24 Monthly Installments',
            'Semi-Annual Payments Available',
            'Possession in 1 Year',
          ].map((step, idx) => (
            <div
              key={step}
              data-payment-step
              className="relative rounded-xl border border-white/10 bg-black/40 p-5 text-sm text-white/90"
            >
              <span className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#6F8CAA]/60 text-xs text-[#B7CADC]">
                {idx + 1}
              </span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="payment-breakdown" className="bg-sardar-black py-20">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Detailed Payment Breakdown</h2>
        <div className="space-y-4">
          {breakdown.map((item) => {
            const open = openItem === item.key;
            return (
              <div key={item.key} className="rounded-xl border border-white/10 bg-sardar-navy/15">
                <button
                  onClick={() => toggleOpen(item.key)}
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

      <Section id="commercial-pricing" className="bg-sardar-navy/20 py-20">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Commercial Inventory Pricing</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            'Price per sq.ft: 65,000 PKR',
            'Flexible payment plan (24 months)',
            'Strategic location + secure parking',
            'High ROI potential',
          ].map((item) => (
            <motion.div
              key={item}
              whileHover={{ y: -3, scale: 1.01 }}
              className="rounded-xl border border-white/10 bg-black/40 p-5 text-sm text-white/90 hover:border-[#7898B6]"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="investment-highlights" className="bg-sardar-black py-20">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Investment Highlights</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: FiTrendingUp, text: '15-20% Annual Rental Yield' },
            { icon: FiMapPin, text: 'High demand tourist location' },
            { icon: FiClock, text: 'Fast project completion' },
            { icon: FiShield, text: 'Secure long-term investment' },
          ].map((item, idx) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-xl border border-white/10 bg-sardar-navy/20 p-5"
            >
              <item.icon className="text-[#9DB5CC]" />
              <p className="mt-3 text-sm text-white/90">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="roi-visualization" className="bg-sardar-navy/20 py-20">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">ROI Projection</h2>
        <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
          <p className="mb-6 text-sm text-sardar-gray">Estimated rental growth over 3 years</p>
          <div className="space-y-4">
            {roiData.map((row, idx) => (
              <motion.div
                key={row.year}
                initial={{ width: 0, opacity: 0.5 }}
                whileInView={{ width: '100%', opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
                className="space-y-1"
              >
                <div className="flex items-center justify-between text-xs text-sardar-gray">
                  <span>{row.year}</span>
                  <span className="text-white">{row.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-[#365777] to-[#8BA5BE]"
                    style={{ width: `${row.value * 4}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="pricing-cta" className="bg-sardar-black py-24">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#2B3E54] bg-sardar-navy/20 px-6 py-12 text-center shadow-[0_0_38px_rgba(13,27,42,0.45)]">
          <h2 className="text-3xl font-semibold md:text-5xl">Start Your Investment Today</h2>
          <p className="mt-3 text-sardar-gray">Secure your unit with flexible plans</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button className="hover:shadow-[0_0_20px_rgba(13,27,42,0.65)]">Book Now</Button>
            <Button
              variant="secondary"
              className={clsx('animate-pulse', 'hover:shadow-[0_0_22px_rgba(13,27,42,0.75)]')}
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
