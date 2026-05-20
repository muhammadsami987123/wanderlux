'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Clock } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/shared/reveal';
import { packages } from '@/lib/data/packages';
import { formatCurrency } from '@/lib/utils';

export function Packages() {
  return (
    <section id="packages" className="relative py-28 md:py-40">
      <Container>
        <SectionHeading
          eyebrow="Curated packages"
          title={
            <>
              Itineraries scripted like a <span className="text-gradient-aurora">film</span>.
            </>
          }
          description="Every package is designed by a travel director. Flights, stays, transfers, and signature experiences — bundled with member pricing."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((p, i) => (
            <Reveal key={p.id} delay={i}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-card"
              >
                <div className="relative h-52">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                  {p.badge && (
                    <div className="absolute left-4 top-4">
                      <Badge variant={p.badge === 'Bestseller' ? 'gold' : 'primary'}>
                        {p.badge}
                      </Badge>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold leading-tight">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{p.subtitle}</p>
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> {p.duration} · {p.type}
                  </p>
                  <ul className="space-y-1.5">
                    {p.inclusions.slice(0, 3).map((inc) => (
                      <li
                        key={inc}
                        className="flex items-center gap-2 text-xs text-muted-foreground"
                      >
                        <Check className="h-3.5 w-3.5 text-success" /> {inc}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-end justify-between border-t border-white/10 pt-4">
                    <div>
                      {p.oldPrice && (
                        <p className="text-xs text-muted-foreground line-through">
                          {formatCurrency(p.oldPrice)}
                        </p>
                      )}
                      <p className="font-display text-2xl font-semibold">
                        {formatCurrency(p.price)}
                        <span className="ml-1 text-xs text-muted-foreground">/person</span>
                      </p>
                    </div>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-aurora text-white shadow-aurora transition-transform group-hover:rotate-45">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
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
