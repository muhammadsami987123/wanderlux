'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/shared/reveal';
import { destinations } from '@/lib/data/destinations';
import { formatCurrency } from '@/lib/utils';

export function Destinations() {
  return (
    <section id="destinations" className="relative py-28 md:py-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" aria-hidden />
      <Container>
        <SectionHeading
          eyebrow="Popular destinations"
          title={
            <>
              Cinematic places, <span className="text-gradient-aurora">handpicked</span>.
            </>
          }
          description="From caldera sunsets to glacier nights — a curated rotation of the world's most photogenic stays, refreshed weekly by our travel editors."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <Reveal key={d.id} delay={i}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative h-[28rem] overflow-hidden rounded-3xl border border-white/10 bg-card"
              >
                <Image
                  src={d.image}
                  alt={`${d.name}, ${d.country}`}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={i < 3}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

                {/* top chips */}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <Badge>
                    <Image
                      src={`https://flagcdn.com/w40/${d.countryCode}.png`}
                      alt=""
                      width={16}
                      height={12}
                      className="rounded-sm"
                    />
                    {d.country}
                  </Badge>
                  <Badge variant="gold">
                    <Star className="h-3 w-3 fill-current" />
                    {d.rating}
                  </Badge>
                </div>

                {/* content */}
                <div className="absolute inset-x-5 bottom-5">
                  <div className="rounded-2xl border border-white/10 bg-background/55 p-5 backdrop-blur-xl">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight">
                          {d.name}
                        </h3>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {d.region} · {d.season}
                        </p>
                      </div>
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-aurora text-white shadow-aurora transition-transform group-hover:rotate-45">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs">
                      <span className="text-muted-foreground">
                        from <strong className="text-foreground">{formatCurrency(d.fromPrice)}</strong> · {d.nights} nights
                      </span>
                      <span className="text-muted-foreground">{d.weather.temp}° · {d.weather.condition}</span>
                    </div>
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
