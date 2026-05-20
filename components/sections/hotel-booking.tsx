'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/shared/reveal';
import { hotels } from '@/lib/data/hotels';
import { formatCurrency } from '@/lib/utils';

const filters = ['All', 'Luxury', 'Boutique', 'Resort', 'City'] as const;

export function HotelBooking() {
  return (
    <section id="hotels" className="relative py-28 md:py-40">
      <Container>
        <SectionHeading
          eyebrow="Stays"
          title={
            <>
              Hotels that tell a <span className="text-gradient-aurora">story</span>.
            </>
          }
          description="Hand-vetted properties with negotiated upgrades, complimentary breakfast, and the option of a private butler — all at member rates."
        />

        {/* filter chips */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {filters.map((f, i) => (
            <button
              key={f}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                i === 0
                  ? 'border-primary/40 bg-primary/15 text-primary'
                  : 'border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20 hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {hotels.map((h, i) => (
            <Reveal key={h.id} delay={i}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-card sm:grid-cols-[1.1fr_1fr]"
              >
                <div className="relative h-64 sm:h-auto">
                  <Image
                    src={h.image}
                    alt={h.name}
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4">
                    <Badge variant="gold">{h.tag}</Badge>
                  </div>
                </div>
                <div className="flex flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Star className="h-3 w-3 fill-gold text-gold" />
                      <span>{h.rating}</span>
                      <span>·</span>
                      <span>{h.reviews.toLocaleString()} reviews</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold leading-tight">
                      {h.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{h.location}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {h.amenities.map((a) => (
                        <Badge key={a} variant="outline">
                          {a}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-end justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                        From
                      </p>
                      <p className="font-display text-2xl font-semibold">
                        {formatCurrency(h.pricePerNight)}
                        <span className="ml-1 text-sm text-muted-foreground">/night</span>
                      </p>
                    </div>
                    <button className="rounded-full bg-gradient-aurora px-5 py-2.5 text-xs font-medium text-white shadow-aurora transition-transform hover:scale-105">
                      Reserve
                    </button>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
