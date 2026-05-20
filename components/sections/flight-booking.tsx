'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, Plane, Sparkles, Users } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

const flights = [
  { from: 'DXB', to: 'CDG', airline: 'Emirates', price: 1290, time: '7h 35m', stops: 'Direct' },
  { from: 'JFK', to: 'NRT', airline: 'ANA', price: 2140, time: '14h 10m', stops: 'Direct' },
  { from: 'LHR', to: 'GIG', airline: 'British', price: 1690, time: '11h 50m', stops: '1 stop' },
];

const tabs = ['Round trip', 'One way', 'Multi-city'] as const;

export function FlightBooking() {
  const [tab, setTab] = React.useState<(typeof tabs)[number]>('Round trip');

  return (
    <section id="flights" className="relative py-28 md:py-40">
      <div className="absolute inset-0 -z-10 mask-fade-b bg-gradient-to-b from-primary/5 to-transparent" aria-hidden />
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Flights"
              title={
                <>
                  Premium cabins, <span className="text-gradient-aurora">priced clearly</span>.
                </>
              }
              description="Real-time fare search across 600+ airlines. We surface only the smoothest routings — and pre-clear seat selection."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Badge variant="primary">
                <Sparkles className="h-3 w-3" /> AI fare predictor
              </Badge>
              <Badge>Free 24h hold</Badge>
              <Badge>Award-points compatible</Badge>
            </div>
          </div>

          {/* Flight search panel */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-1 -z-10 rounded-3xl bg-gradient-aurora opacity-25 blur-2xl" aria-hidden />
            <div className="rounded-3xl border border-white/10 bg-background/65 p-6 backdrop-blur-2xl shadow-glass-md">
              {/* tabs */}
              <div className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                {tabs.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      tab === t ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab === t && (
                      <motion.span
                        layoutId="flight-tab"
                        className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{t}</span>
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field icon={<MapPin className="h-4 w-4" />} label="From" value="Dubai (DXB)" />
                <Field icon={<MapPin className="h-4 w-4" />} label="To" value="Paris (CDG)" />
                <Field icon={<Calendar className="h-4 w-4" />} label="Depart" value="22 May 2026" />
                <Field icon={<Calendar className="h-4 w-4" />} label="Return" value="30 May 2026" />
                <Field icon={<Users className="h-4 w-4" />} label="Travelers" value="2 adults · Business" />
                <div className="grid">
                  <Button size="lg" variant="primary" className="h-full">
                    <Plane className="h-4 w-4" /> Search flights
                  </Button>
                </div>
              </div>

              {/* live fare preview */}
              <div className="mt-6 space-y-2">
                {flights.map((f) => (
                  <div
                    key={`${f.from}-${f.to}`}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:bg-white/[0.06]"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm tabular-nums">
                        {f.from} <ArrowRight className="inline h-3 w-3 text-muted-foreground" /> {f.to}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {f.airline} · {f.time} · {f.stops}
                      </span>
                    </div>
                    <span className="font-display text-lg font-semibold">
                      {formatCurrency(f.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function Field({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:bg-white/[0.06]">
      <span className="flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {icon} {label}
      </span>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </div>
  );
}
