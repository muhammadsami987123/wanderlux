'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, FileCheck2, Globe2, Send, ShieldCheck, Upload } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: Globe2,
    title: 'Choose destination',
    body: 'Pick from 195 countries — we instantly pull the latest requirements, processing times, and fees.',
  },
  {
    icon: Upload,
    title: 'Upload documents',
    body: 'Drag & drop passport, photos, and itinerary. Our AI scans for issues before you submit.',
  },
  {
    icon: FileCheck2,
    title: 'Expert review',
    body: 'A senior visa officer audits your file in under 24 hours and flags missing paperwork early.',
  },
  {
    icon: Send,
    title: 'Embassy submission',
    body: "We submit, track, and notify. You watch progress live from your Wanderlux dashboard.",
  },
];

const supportedCountries = [
  { name: 'United States', code: 'us', duration: '8–12 weeks', success: '98%' },
  { name: 'United Kingdom', code: 'gb', duration: '3 weeks', success: '99%' },
  { name: 'Schengen', code: 'eu', duration: '15 days', success: '97%' },
  { name: 'Canada', code: 'ca', duration: '4 weeks', success: '98%' },
  { name: 'Australia', code: 'au', duration: '4–6 weeks', success: '96%' },
  { name: 'UAE', code: 'ae', duration: '3–5 days', success: '99%' },
];

export function VisaAssistance() {
  return (
    <section id="visa" className="relative py-28 md:py-40">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" aria-hidden />
      <Container>
        <SectionHeading
          eyebrow="Visa concierge"
          title={
            <>
              Borders without <span className="text-gradient-aurora">friction</span>.
            </>
          }
          description="An end-to-end workflow that demystifies visas — from document checklist to embassy submission and live status tracking."
        />

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
          {/* Stepper */}
          <ol className="relative space-y-5 before:absolute before:left-[1.625rem] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-primary/40 before:via-accent/30 before:to-transparent">
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex gap-5 rounded-3xl border border-white/10 bg-card/60 p-5 backdrop-blur-xl"
              >
                <span className="relative grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gradient-aurora shadow-aurora">
                  <s.icon className="h-5 w-5 text-white" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                      Step {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h4 className="mt-1 font-display text-xl font-semibold">{s.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>

          {/* Countries list */}
          <div className="relative">
            <div className="absolute -inset-1 -z-10 rounded-3xl bg-gradient-aurora opacity-15 blur-2xl" aria-hidden />
            <div className="rounded-3xl border border-white/10 bg-background/65 p-6 backdrop-blur-2xl shadow-glass-md">
              <div className="flex items-center justify-between">
                <h4 className="font-display text-xl font-semibold">Live processing times</h4>
                <Badge variant="success">
                  <ShieldCheck className="h-3 w-3" /> Verified
                </Badge>
              </div>
              <ul className="mt-5 divide-y divide-white/5">
                {supportedCountries.map((c) => (
                  <li key={c.code} className="flex items-center justify-between py-3">
                    <span className="text-sm font-medium">{c.name}</span>
                    <span className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{c.duration}</span>
                      <span className="inline-flex items-center gap-1 text-success">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {c.success}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
              <Button variant="primary" className="mt-6 w-full">
                Start my application
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
