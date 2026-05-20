'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Filter, MapPin, Plane, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const bookings = [
  {
    id: 'WLX-2410',
    title: 'Aegean Odyssey',
    location: 'Athens · Mykonos · Santorini',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=80',
    dates: 'Jun 18 — Jun 26, 2026',
    status: 'Upcoming',
    paid: '$3,290',
    nights: 8,
  },
  {
    id: 'WLX-2389',
    title: 'Sakura Trails',
    location: 'Tokyo · Hakone · Kyoto',
    image:
      'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1400&q=80',
    dates: 'Mar 28 — Apr 6, 2026',
    status: 'Completed',
    paid: '$4,490',
    nights: 9,
  },
  {
    id: 'WLX-2351',
    title: 'Sahara Mirage',
    location: 'Marrakech · Merzouga · Fes',
    image:
      'https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=80',
    dates: 'Nov 04 — Nov 11, 2025',
    status: 'Completed',
    paid: '$2,190',
    nights: 7,
  },
  {
    id: 'WLX-2407',
    title: 'Fjordlands Expedition',
    location: 'Queenstown · Milford',
    image:
      'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=80',
    dates: 'Dec 12 — Dec 21, 2026',
    status: 'Draft',
    paid: '$0',
    nights: 9,
  },
];

const tabs = ['All', 'Upcoming', 'Completed', 'Draft'] as const;
type Tab = (typeof tabs)[number];

export default function BookingsPage() {
  const [tab, setTab] = React.useState<Tab>('All');
  const [query, setQuery] = React.useState('');

  const filtered = bookings.filter((b) => {
    const matchesTab = tab === 'All' || b.status === tab;
    const matchesQuery =
      !query ||
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.location.toLowerCase().includes(query.toLowerCase()) ||
      b.id.toLowerCase().includes(query.toLowerCase());
    return matchesTab && matchesQuery;
  });

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h1 className="font-display text-4xl font-semibold md:text-5xl">My bookings</h1>
        <p className="mt-2 text-muted-foreground">
          Every itinerary, payment, and visa filing — in one place.
        </p>
      </div>

      {/* Tabs + search */}
      <div className="flex flex-col gap-3 rounded-3xl border border-white/10 bg-card/60 p-3 backdrop-blur-xl md:flex-row md:items-center">
        <div className="relative inline-flex rounded-2xl bg-white/[0.03] p-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`relative rounded-xl px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                tab === t ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab === t && (
                <motion.span
                  layoutId="bookings-tab"
                  className="absolute inset-0 -z-10 rounded-xl bg-gradient-aurora shadow-aurora"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              {t}
            </button>
          ))}
        </div>

        <div className="relative flex-1">
          <label htmlFor="bookings-search" className="sr-only">
            Search your bookings
          </label>
          <Search
            aria-hidden
            className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="bookings-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search booking ID, destination…"
            className="pl-11"
          />
        </div>
        <Button variant="secondary" size="default">
          <Filter className="h-4 w-4" /> Filters
        </Button>
      </div>

      {/* List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((b) => (
            <motion.article
              key={b.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group grid grid-cols-1 gap-4 overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-4 backdrop-blur-xl md:grid-cols-[180px_1fr_auto] md:gap-6 md:p-5"
            >
              <div className="relative h-32 w-full overflow-hidden rounded-2xl md:h-32 md:w-[180px]">
                <Image
                  src={b.image}
                  alt={b.title}
                  fill
                  sizes="180px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                    {b.id}
                  </span>
                  <StatusBadge status={b.status} />
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold">{b.title}</h3>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" /> {b.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" /> {b.dates}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Plane className="h-3.5 w-3.5" /> {b.nights} nights
                  </span>
                </div>
              </div>

              <div className="flex flex-row items-center justify-between gap-3 md:flex-col md:items-end md:justify-center">
                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                    Trip total
                  </p>
                  <p className="font-display text-xl font-semibold">{b.paid}</p>
                </div>
                <Button variant="secondary" size="sm">
                  View <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-card/60 p-16 text-center backdrop-blur-xl">
            <p className="text-muted-foreground">
              No bookings here yet — start planning something quiet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles =
    status === 'Upcoming'
      ? 'border-primary/30 bg-primary/10 text-primary'
      : status === 'Completed'
        ? 'border-success/30 bg-success/10 text-success'
        : 'border-gold/30 bg-gold/10 text-gold';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] ${styles}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
