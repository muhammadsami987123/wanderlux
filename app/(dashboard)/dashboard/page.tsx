import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  CalendarCheck2,
  Compass,
  CreditCard,
  Plane,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Dashboard — Wanderlux',
  description: 'Your private travel office.',
};

const stats = [
  { icon: Plane, label: 'Upcoming trips', value: '2', accent: 'primary' },
  { icon: CalendarCheck2, label: 'Past trips', value: '14', accent: 'accent' },
  { icon: CreditCard, label: 'Lifetime spend', value: '$28,420', accent: 'gold' },
  { icon: ShieldCheck, label: 'Visas filed', value: '6', accent: 'success' },
];

const nextTrip = {
  title: 'Aegean Odyssey',
  subtitle: 'Athens · Mykonos · Santorini',
  date: 'Departs Jun 18, 2026',
  countdown: 29,
  image:
    'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80',
};

const upcoming = [
  { time: 'Jun 18', title: 'Flight EK 624 · DXB → ATH', detail: '21:30 · 5h 10m · Emirates A380' },
  { time: 'Jun 19', title: 'Check-in · Grace Hotel Mykonos', detail: 'Sea-view suite · 5 nights' },
  { time: 'Jun 22', title: 'Private yacht charter', detail: '8h · Captain + chef · Aegean blue' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Sun className="mr-1 inline h-3.5 w-3.5 text-gold" /> Good morning · Karachi
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-tight md:text-5xl">
            Welcome back, <span className="text-gradient-aurora">Aria</span>.
          </h1>
          <p className="mt-2 text-muted-foreground">
            Your next journey departs in <span className="text-foreground">29 days</span>. Sofia drafted three dining options for Santorini — review when you have a moment.
          </p>
        </div>
        <Button variant="primary" asChild>
          <Link href="/destinations">
            Plan a new trip <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-5 backdrop-blur-xl"
          >
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-aurora opacity-10 blur-2xl" />
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 text-primary">
              <s.icon className="h-4 w-4" />
            </span>
            <p className="mt-4 font-display text-3xl font-semibold tabular-nums">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* Next trip */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-xl"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(6,7,12,0.2), rgba(6,7,12,0.85)), url(${nextTrip.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="flex h-full flex-col justify-end p-8 md:p-12">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-background/60 px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] backdrop-blur">
              <Sparkles className="h-3 w-3 text-gold" /> Your next journey
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold md:text-4xl">{nextTrip.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{nextTrip.subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs">
                {nextTrip.date}
              </span>
              <span className="rounded-full bg-gradient-aurora px-3 py-1 text-xs font-medium text-white shadow-aurora">
                T-minus {nextTrip.countdown} days
              </span>
            </div>
            <div className="mt-6 flex gap-2">
              <Button variant="primary" size="sm" asChild>
                <Link href="/dashboard/bookings">
                  View itinerary <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button variant="secondary" size="sm">
                <Compass className="h-3.5 w-3.5" /> Message Sofia
              </Button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl">
          <h3 className="font-display text-lg font-semibold">Up next</h3>
          <ol className="mt-5 space-y-4">
            {upcoming.map((u) => (
              <li key={u.title} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-center">
                  <span className="text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {u.time.split(' ')[0]}
                  </span>
                  <span className="font-display text-sm font-semibold leading-none">{u.time.split(' ')[1]}</span>
                </span>
                <div>
                  <p className="text-sm font-medium">{u.title}</p>
                  <p className="text-xs text-muted-foreground">{u.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link
            href="/dashboard/bookings"
            className="mt-6 inline-flex items-center gap-1 text-sm text-primary"
          >
            See full timeline <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Concierge tease */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl md:p-10">
        <div className="absolute inset-0 bg-gradient-aurora opacity-10" aria-hidden />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="font-display text-2xl font-semibold">Sofia, your concierge</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Online now · responds in &lt;12 minutes during business hours.
            </p>
          </div>
          <Button variant="primary" size="lg">
            Open chat
          </Button>
        </div>
      </div>
    </div>
  );
}
