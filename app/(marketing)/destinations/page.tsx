'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Search, Star } from 'lucide-react';
import { PageHero } from '@/components/shared/page-hero';
import { Container } from '@/components/shared/container';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { destinations } from '@/lib/data/destinations';

const regions = ['All', 'Europe', 'Asia', 'Africa', 'Indian Ocean', 'Oceania'];

export default function DestinationsPage() {
  const [query, setQuery] = React.useState('');
  const [region, setRegion] = React.useState('All');

  const filtered = destinations.filter((d) => {
    const matchesRegion = region === 'All' || d.region === region;
    const matchesQuery =
      !query ||
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.country.toLowerCase().includes(query.toLowerCase());
    return matchesRegion && matchesQuery;
  });

  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title={
          <>
            120+ places, <span className="text-gradient-aurora">one taste</span>.
          </>
        }
        description="From sun-bleached Cyclades cliffs to aurora-lit Reykjavík — editorial picks scored by our travel directors."
      />

      {/* Filters */}
      <Container>
        <div className="mb-12 flex flex-col gap-4 rounded-3xl border border-white/10 bg-card/60 p-4 backdrop-blur-xl md:flex-row md:items-center">
          <div className="relative flex-1">
            <label htmlFor="dest-search" className="sr-only">
              Search destinations
            </label>
            <Search
              aria-hidden
              className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="dest-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a city, country, or region…"
              className="pl-11"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {regions.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all ${
                  region === r
                    ? 'border-transparent bg-gradient-aurora text-white shadow-aurora'
                    : 'border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20 hover:text-foreground'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </Container>

      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((d, i) => (
              <motion.article
                key={d.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={d.image}
                    alt={d.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-background/60 px-3 py-1 text-xs backdrop-blur">
                    <Image
                      src={`https://flagcdn.com/24x18/${d.countryCode}.png`}
                      alt={d.country}
                      width={18}
                      height={14}
                      className="rounded-[3px]"
                    />
                    {d.country}
                  </span>
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-gold/30 bg-gold/15 px-3 py-1 text-xs text-gold">
                    <Star className="h-3 w-3 fill-current" /> {d.rating}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold">{d.name}</h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" /> {d.region} · {d.season}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">from</p>
                      <p className="font-display text-xl font-semibold">${d.fromPrice}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {d.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.7rem] text-muted-foreground"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <Button variant="secondary" size="sm" asChild className="mt-6 self-start">
                    <Link href={`/destinations/${d.id}`}>
                      Explore {d.name} <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-3xl border border-white/10 bg-card/60 p-16 text-center backdrop-blur-xl">
              <p className="text-muted-foreground">
                No destinations match — try clearing your filters.
              </p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
