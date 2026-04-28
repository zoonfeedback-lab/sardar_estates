'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FiPhoneCall, FiMessageCircle, FiMail, FiMapPin, FiClock, FiShield } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { clsx } from 'clsx';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

const inquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  phone: z
    .string()
    .min(10, 'Phone number is too short')
    .regex(/^[0-9+\-\s()]+$/, 'Please enter a valid phone number'),
  email: z.string().email('Please enter a valid email address'),
  unitType: z.enum(['Studio', '1 Bed', '2 Bed', 'Farm Plot'], {
    errorMap: () => ({ message: 'Please select a unit type' }),
  }),
  message: z.string().max(400, 'Message is too long').optional(),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

const inputClass =
  'w-full rounded-lg border border-white/15 bg-black/35 px-4 py-3 text-white placeholder:text-sardar-gray outline-none transition-all focus:border-[#5D7A99] focus:shadow-[0_0_18px_rgba(13,27,42,0.65)]';

export default function ContactBookingPage() {
  const [submitted, setSubmitted] = useState(false);
  const whatsappMessage = encodeURIComponent(
    'Hi Sardar Estate, I am interested in Sky Residency Khanspur. Please share details and availability.'
  );
  const whatsappLink = `https://wa.me/923169205409?text=${whatsappMessage}`;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      unitType: undefined,
      message: '',
    },
  });

  useEffect(() => {
    gsap.fromTo('[data-contact-hero]', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 });
  }, []);

  const onSubmit = async (values: InquiryFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.log('Inquiry submitted:', values);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <main className="bg-sardar-black text-white">
      <Navbar />

      <section className="flex min-h-[62vh] items-center justify-center bg-gradient-to-b from-sardar-black to-sardar-navy pt-28">
        <div className="container mx-auto px-6 text-center md:px-12">
          <h1 data-contact-hero className="text-4xl font-semibold md:text-6xl">
            Get in Touch
          </h1>
          <p data-contact-hero className="mx-auto mt-4 max-w-2xl text-lg text-sardar-gray md:text-2xl">
            Book your visit or speak with our team
          </p>
        </div>
      </section>

      <Section id="quick-contact" className="bg-sardar-black py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Call Us',
              value: '0316 9205409',
              href: 'tel:03169205409',
              icon: FiPhoneCall,
            },
            {
              title: 'WhatsApp',
              value: 'Direct chat',
              href: whatsappLink,
              icon: FiMessageCircle,
            },
            {
              title: 'Email',
              value: 'contact@sardarestate.com',
              href: 'mailto:contact@sardarestate.com',
              icon: FiMail,
            },
          ].map((item) => (
            <motion.a
              key={item.title}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              whileHover={{ scale: 1.02, y: -3 }}
              className="rounded-xl border border-white/10 bg-sardar-navy/20 p-5 transition-all hover:border-[#7C9ABB] hover:shadow-[0_0_22px_rgba(13,27,42,0.55)]"
            >
              <item.icon className="text-[#A9C0D4]" />
              <p className="mt-3 text-sm text-sardar-gray">{item.title}</p>
              <p className="mt-1 text-lg">{item.value}</p>
            </motion.a>
          ))}
        </div>
      </Section>

      <Section id="booking-form" className="bg-sardar-navy/20 py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Booking Inquiry</h2>
            <p className="mt-4 text-sardar-gray">
              Fill out a quick inquiry and our consultant will contact you shortly with availability and next steps.
            </p>
            <div className="mt-6 rounded-xl border border-white/10 bg-black/35 p-4 text-sm text-sardar-gray">
              Response time: Typically within working hours.
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-2xl border border-white/10 bg-black/40 p-6">
            <div>
              <label className="mb-2 block text-sm text-sardar-gray">Full Name</label>
              <input className={inputClass} {...register('fullName')} placeholder="Your full name" />
              {errors.fullName && <p className="mt-1 text-xs text-red-300">{errors.fullName.message}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-sardar-gray">Phone Number</label>
                <input className={inputClass} {...register('phone')} placeholder="03xx xxxxxxx" />
                {errors.phone && <p className="mt-1 text-xs text-red-300">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="mb-2 block text-sm text-sardar-gray">Email Address</label>
                <input className={inputClass} {...register('email')} placeholder="you@example.com" />
                {errors.email && <p className="mt-1 text-xs text-red-300">{errors.email.message}</p>}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-sardar-gray">Select Unit Type</label>
              <select className={clsx(inputClass, 'appearance-none')} {...register('unitType')}>
                <option value="" className="bg-sardar-black">
                  Select one
                </option>
                <option value="Studio" className="bg-sardar-black">
                  Studio
                </option>
                <option value="1 Bed" className="bg-sardar-black">
                  1 Bed
                </option>
                <option value="2 Bed" className="bg-sardar-black">
                  2 Bed
                </option>
                <option value="Farm Plot" className="bg-sardar-black">
                  Farm Plot
                </option>
              </select>
              {errors.unitType && <p className="mt-1 text-xs text-red-300">{errors.unitType.message}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm text-sardar-gray">Message (optional)</label>
              <textarea className={inputClass} rows={4} {...register('message')} placeholder="Tell us your requirement..." />
              {errors.message && <p className="mt-1 text-xs text-red-300">{errors.message.message}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
            </Button>
            {submitted && <p className="text-center text-sm text-[#B7CADC]">Inquiry submitted successfully. Our team will contact you shortly.</p>}
          </form>
        </div>
      </Section>

      <Section id="location" containerClass="px-0 md:px-0" className="bg-sardar-black py-20">
        <div className="mx-auto mb-6 max-w-6xl px-6 md:px-12">
          <h2 className="text-3xl font-semibold md:text-4xl">Project Location</h2>
        </div>
        <div className="h-[380px] w-full border-y border-white/10 bg-sardar-navy/25">
          <iframe
            title="Sky Residency Khanspur Location"
            src="https://www.google.com/maps?q=Khanspur,+Pakistan&output=embed"
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="mx-auto mt-5 max-w-6xl px-6 md:px-12">
          <a
            href="https://maps.google.com/?q=Khanspur,+Pakistan"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg border border-white/10 px-4 py-2 text-sm text-sardar-gray hover:border-[#7C9ABB] hover:text-white"
          >
            Open Directions
          </a>
        </div>
      </Section>

      <Section id="office-details" className="bg-sardar-navy/20 py-20">
        <h2 className="mb-8 text-3xl font-semibold md:text-4xl">Office Details</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: FiMapPin, label: 'Office Address', value: 'Sky Residency Sales Office, Khanspur, Pakistan' },
            { icon: FiPhoneCall, label: 'Phone Number', value: 'WhatsApp Direct Message' },
            { icon: FiClock, label: 'Working Hours', value: 'Mon - Sat, 10:00 AM - 7:00 PM' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-white/10 bg-black/35 p-5">
              <item.icon className="text-[#A9C0D4]" />
              <p className="mt-3 text-xs uppercase tracking-wider text-sardar-gray">{item.label}</p>
              {item.label === 'Phone Number' ? (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#2B4D3F] bg-[#0F3D2E]/40 px-3 py-1.5 text-sm text-white transition-all hover:shadow-[0_0_16px_rgba(15,61,46,0.65)]"
                >
                  <FaWhatsapp className="text-[#7ED7A8]" />
                  Message on WhatsApp
                </a>
              ) : (
                <p className="mt-1 text-sm text-white/90">{item.value}</p>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section id="trust" className="bg-sardar-black py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {['Trusted by Investors', 'Secure & Transparent Process'].map((item) => (
            <div key={item} className="rounded-xl border border-white/10 bg-sardar-navy/20 p-5 text-center text-sm">
              <FiShield className="mx-auto mb-2 text-[#A9C0D4]" />
              {item}
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact-cta" className="bg-sardar-navy/20 py-24">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#2B3E54] bg-black/45 p-10 text-center shadow-[0_0_35px_rgba(13,27,42,0.4)]">
          <h2 className="text-3xl font-semibold md:text-5xl">Secure Your Unit Today</h2>
          <p className="mt-3 text-sardar-gray">Limited availability</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button className="animate-pulse hover:shadow-[0_0_20px_rgba(13,27,42,0.65)]">Call Now</Button>
            <Button variant="secondary" className="hover:shadow-[0_0_20px_rgba(13,27,42,0.7)]">
              Book Visit
            </Button>
          </div>
        </div>
      </Section>

      <Footer />
    </main>
  );
}
