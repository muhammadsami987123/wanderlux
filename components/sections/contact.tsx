'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const offices = [
  { city: 'Karachi', country: 'Pakistan', tz: 'GMT+5', x: 70, y: 50 },
  { city: 'Dubai', country: 'UAE', tz: 'GMT+4', x: 62, y: 50 },
  { city: 'London', country: 'UK', tz: 'GMT+0', x: 47, y: 36 },
  { city: 'New York', country: 'USA', tz: 'GMT-5', x: 25, y: 42 },
  { city: 'Tokyo', country: 'Japan', tz: 'GMT+9', x: 86, y: 44 },
];

export function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40">
      <Container>
        <SectionHeading
          eyebrow="Contact & support"
          title={
            <>
              We answer in <span className="text-gradient-aurora">minutes</span>, not days.
            </>
          }
          description="A real human concierge is online 24/7. Or drop us a note — we typically reply in under 12 minutes."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl"
          >
            <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden />
            <div className="absolute inset-0 aurora-bg opacity-60" aria-hidden />

            <div className="relative">
              <h3 className="font-display text-xl font-semibold">A team across timezones</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Five hubs · 38 languages · never asleep.
              </p>

              {/* Schematic world map */}
              <div className="relative mt-6 aspect-[2/1] w-full">
                <svg viewBox="0 0 100 50" className="absolute inset-0 h-full w-full opacity-30">
                  <defs>
                    <pattern id="dot" patternUnits="userSpaceOnUse" width="2" height="2">
                      <circle cx="1" cy="1" r="0.3" fill="hsl(var(--primary))" />
                    </pattern>
                  </defs>
                  <path
                    d="M5,30 Q15,15 30,20 T55,25 Q70,15 85,22 Q95,28 95,35 Q70,42 50,38 Q30,40 15,38 Z"
                    fill="url(#dot)"
                  />
                  <path
                    d="M20,12 Q30,8 45,12 Q60,15 70,12 Q80,10 85,14"
                    fill="url(#dot)"
                  />
                </svg>

                {offices.map((o) => (
                  <div
                    key={o.city}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${o.x}%`, top: `${o.y}%` }}
                  >
                    <span className="relative flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-glow-pulse rounded-full bg-primary/50" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-gradient-aurora ring-2 ring-background" />
                    </span>
                    <span className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-background/80 px-2 py-0.5 text-[0.65rem] font-medium backdrop-blur">
                      {o.city} · {o.tz}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                <ContactRow icon={<Mail className="h-4 w-4" />} label="hello@wanderlux.com" />
                <ContactRow icon={<Phone className="h-4 w-4" />} label="+92 347 7286878" />
                <ContactRow icon={<MapPin className="h-4 w-4" />} label="Karachi, PK" />
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold">Send us a note</h3>
              <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-glow-pulse" />
                Live · 24/7
              </span>
            </div>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="Name" htmlFor="contact-name">
                  <Input id="contact-name" name="name" autoComplete="name" placeholder="Aria Mendes" />
                </Field>
                <Field label="Email" htmlFor="contact-email">
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="aria@studio.co"
                  />
                </Field>
              </div>
              <Field label="What can we help with?" htmlFor="contact-topic">
                <select
                  id="contact-topic"
                  name="topic"
                  className="flex h-11 w-full rounded-xl border border-border bg-background-elevated/60 px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                >
                  <option>Plan an itinerary</option>
                  <option>Visa concierge</option>
                  <option>Group / corporate travel</option>
                  <option>Press &amp; partnerships</option>
                </select>
              </Field>
              <Field label="Tell us more" htmlFor="contact-message">
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Dream destination, dates, style…"
                  className="flex w-full rounded-xl border border-border bg-background-elevated/60 px-4 py-3 text-sm placeholder:text-muted-foreground/70 outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                />
              </Field>
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground">
                By submitting you agree to our privacy policy. We reply in &lt;12 minutes during business hours.
              </p>
              <Button variant="primary" size="lg" type="submit">
                <Send className="h-4 w-4" /> Send message
              </Button>
            </div>
          </motion.form>
        </div>

        {/* Live chat floating tease */}
        <div className="mt-10 flex items-center justify-center">
          <button className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-card/60 px-5 py-3 backdrop-blur-xl transition-all hover:border-white/20 hover:bg-card/80">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-aurora text-white shadow-aurora">
              <MessageCircle className="h-4 w-4" />
            </span>
            <span className="text-sm">
              Or chat live — <span className="text-foreground font-medium">Sofia</span> is online now
            </span>
            <span className="h-2 w-2 rounded-full bg-success animate-glow-pulse" />
          </button>
        </div>
      </Container>
    </section>
  );
}

function ContactRow({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2 text-muted-foreground">
      <span className="text-primary">{icon}</span>
      <span className="text-xs">{label}</span>
    </div>
  );
}

function Field({
  label,
  children,
  htmlFor,
}: {
  label: string;
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
