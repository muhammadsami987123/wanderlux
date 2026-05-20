import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { Container } from '@/components/shared/container';
import { Button } from '@/components/ui/button';
import {
  ArrowUpRight,
  Building2,
  CalendarHeart,
  Globe2,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services — Wanderlux',
  description:
    'Flights, hotels, visas, curated packages, AI itineraries, and 24/7 concierge — all under one quiet, premium roof.',
};

const services = [
  {
    icon: Plane,
    title: 'Flight booking',
    body: 'Member fares across 700+ airlines, price-lock for 14 days, AI fare-drop alerts.',
    href: '/flights',
  },
  {
    icon: Building2,
    title: 'Hotel & villa',
    body: '8,400+ luxury stays with room upgrades, late checkouts, and complimentary breakfast.',
    href: '/hotels',
  },
  {
    icon: ShieldCheck,
    title: 'Visa concierge',
    body: 'A human visa officer prepares your file — 99% success across US, UK, Schengen, Canada.',
    href: '/visa',
  },
  {
    icon: Sparkles,
    title: 'Curated packages',
    body: 'Editorial itineraries scored by our travel directors — honeymoons, sabbaticals, expeditions.',
    href: '/packages',
  },
  {
    icon: Globe2,
    title: 'AI itineraries',
    body: 'Our travel intelligence reads your tastes, season, and budget — and writes a journey in seconds.',
    href: '/destinations',
  },
  {
    icon: CalendarHeart,
    title: 'Concierge 24/7',
    body: 'A real travel director, in 38 languages, before, during, and after your trip.',
    href: '/contact',
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={
          <>
            One studio. <span className="text-gradient-aurora">Every journey.</span>
          </>
        }
        description="Six services, one director. From the first daydream to the last boarding pass — Wanderlux handles the seams so you can stay in the scene."
      />

      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-aurora opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm text-primary">
                  Explore <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-card/60 p-10 text-center backdrop-blur-xl md:p-14">
            <h3 className="font-display text-3xl font-semibold md:text-4xl">
              Want a journey designed in 24 hours?
            </h3>
            <p className="max-w-xl text-muted-foreground">
              Our concierge will draft a complete itinerary — flights, stays, visas, dining — and send it back the next morning.
            </p>
            <Button variant="primary" size="lg" asChild>
              <Link href="/contact">
                Request a private brief <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
