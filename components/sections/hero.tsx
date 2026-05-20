'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Search, Sparkles, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/shared/container';

const HeroScene = dynamic(() => import('@/components/three/hero-scene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-globe opacity-50" aria-hidden />
  ),
});

const trustMetrics = [
  { value: '120+', label: 'Countries' },
  { value: '50k+', label: 'Travelers' },
  { value: '4.9★', label: 'Rating' },
  { value: '24/7', label: 'Concierge' },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-32">
      {/* layered backdrops */}
      <div className="absolute inset-0 -z-20 bg-gradient-night-sky" aria-hidden />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-50" aria-hidden />
      <div className="absolute inset-0 -z-10 aurora-bg" aria-hidden />

      {/* 3D scene fills the entire hero */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <HeroScene />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-xl"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            AI-powered travel concierge · v1 live
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-balance md:text-7xl lg:text-[5.5rem]"
          >
            Where{' '}
            <span className="text-gradient-aurora">luxury</span> <br className="hidden md:block" />
            meets the world.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Plan, book, and live cinematic journeys across 120+ countries. Flights, hotels, visas,
            and AI-crafted itineraries — all in one signature experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <Button size="xl" variant="primary" className="group">
              Plan my journey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="xl" variant="secondary">
              Explore destinations
            </Button>
          </motion.div>
        </div>

        {/* Glass search panel */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="absolute -inset-px rounded-3xl bg-gradient-aurora opacity-50 blur-2xl" aria-hidden />
          <div className="relative rounded-3xl border border-white/10 bg-background/60 p-2 backdrop-blur-2xl shadow-glass-md">
            <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.2fr_1.2fr_1fr_0.9fr_auto]">
              <SearchField name="from" icon={<MapPin className="h-4 w-4" />} label="From" placeholder="City or airport" autoComplete="off" />
              <SearchField name="to" icon={<MapPin className="h-4 w-4" />} label="To" placeholder="Where to?" autoComplete="off" />
              <SearchField name="dates" icon={<Calendar className="h-4 w-4" />} label="Dates" placeholder="Add dates" autoComplete="off" />
              <SearchField name="travelers" icon={<Users className="h-4 w-4" />} label="Travelers" placeholder="2 adults" autoComplete="off" />
              <div className="p-1">
                <Button size="lg" variant="primary" className="h-full w-full md:px-6" aria-label="Search">
                  <Search className="h-4 w-4" />
                  <span className="hidden md:inline">Search</span>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-y-6 md:grid-cols-4"
        >
          {trustMetrics.map((m) => (
            <div key={m.label} className="text-center">
              <div className="font-display text-3xl font-semibold tracking-tight">{m.value}</div>
              <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {m.label}
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function SearchField({
  icon,
  label,
  placeholder,
  name,
  autoComplete,
}: {
  icon: React.ReactNode;
  label: string;
  placeholder: string;
  name: string;
  autoComplete?: string;
}) {
  return (
    <label
      htmlFor={`hero-${name}`}
      className="group flex flex-col gap-1 rounded-2xl px-4 py-3 text-left transition-colors hover:bg-white/[0.04] focus-within:bg-white/[0.05] focus-within:ring-2 focus-within:ring-primary/40"
    >
      <span className="flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {icon}
        {label}
      </span>
      <input
        id={`hero-${name}`}
        name={name}
        type="text"
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="border-0 bg-transparent p-0 text-sm font-medium text-foreground outline-none placeholder:text-muted-foreground/60"
      />
    </label>
  );
}
