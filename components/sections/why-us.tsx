'use client';

import { motion } from 'framer-motion';
import { Award, Compass, Globe2, HeartHandshake, Lock, Sparkles } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { AnimatedCounter } from '@/components/shared/animated-counter';
import { Reveal } from '@/components/shared/reveal';

const pillars = [
  {
    icon: Compass,
    title: 'AI-crafted itineraries',
    body: 'Our travel intelligence reads your tastes, season, and budget — and writes a journey in seconds.',
  },
  {
    icon: HeartHandshake,
    title: '24/7 human concierge',
    body: 'A real travel director is one tap away in 38 languages, before, during, and after your trip.',
  },
  {
    icon: Lock,
    title: 'Price-lock protection',
    body: 'Book today, pay later. Lock fares for up to 14 days at no cost while you finalize details.',
  },
  {
    icon: Award,
    title: 'Member-only rates',
    body: 'We negotiate room upgrades, late checkouts, and complimentary breakfast at 8,000+ stays.',
  },
];

const stats = [
  { value: 124, suffix: '+', label: 'Countries served' },
  { value: 52000, suffix: '+', label: 'Happy travelers' },
  { value: 8400, suffix: '+', label: 'Luxury stays' },
  { value: 99, suffix: '%', label: 'Visa success rate' },
];

export function WhyUs() {
  return (
    <section id="why-us" className="relative py-28 md:py-40">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/[0.04] to-transparent" aria-hidden />
      <Container>
        <SectionHeading
          eyebrow="Why Wanderlux"
          title={
            <>
              Built like a private <span className="text-gradient-aurora">travel office</span>.
            </>
          }
          description="Software that feels like a five-star concierge, paired with humans who actually know your destination."
        />

        {/* stats strip */}
        <Reveal>
          <div className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-card/40 backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-aurora opacity-10" aria-hidden />
            <div className="relative grid grid-cols-2 divide-y divide-white/5 md:grid-cols-4 md:divide-x md:divide-y-0">
              {stats.map((s) => (
                <div key={s.label} className="px-6 py-8 text-center">
                  <div className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                    <AnimatedCounter value={s.value} suffix={s.suffix} />
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-aurora opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 text-primary">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* badges row */}
        <Reveal>
          <div className="mt-14 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              <Sparkles className="h-3.5 w-3.5 text-gold" /> Featured in Condé Nast Traveler
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              <Globe2 className="h-3.5 w-3.5 text-primary" /> IATA & ASTA accredited
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              <Award className="h-3.5 w-3.5 text-accent" /> 2026 Travel + Leisure A-List
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
