'use client';

import * as React from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';
import { testimonials } from '@/lib/data/testimonials';

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });
  const [selected, setSelected] = React.useState(0);

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect);
    onSelect();
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="testimonials" className="relative py-28 md:py-40">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Travelers"
            title={
              <>
                A <span className="text-gradient-aurora">cult following</span> of cinephile travelers.
              </>
            }
            description="Real stories from people who've trusted us with their honeymoons, sabbaticals, and once-in-a-lifetime expeditions."
          />
          <div className="flex gap-2 self-end">
            <Button
              variant="secondary"
              size="icon"
              aria-label="Previous"
              onClick={() => emblaApi?.scrollPrev()}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              aria-label="Next"
              onClick={() => emblaApi?.scrollNext()}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          aria-roledescription="carousel"
          aria-label="Traveler testimonials"
          aria-live="polite"
          className="mt-12 overflow-hidden"
          ref={emblaRef}
        >
          <div className="flex gap-6">
            {testimonials.map((t) => (
              <article
                key={t.id}
                className="relative flex min-w-0 shrink-0 grow-0 basis-full flex-col rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl md:basis-[calc(50%-12px)] lg:basis-[calc(33.333%-16px)]"
              >
                <Quote className="h-8 w-8 text-primary/40" />
                <p className="mt-4 flex-1 text-base leading-relaxed text-foreground/90">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    width={44}
                    height={44}
                    className="rounded-full"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{t.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.role} · {t.location}
                    </p>
                  </div>
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* dots */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-1.5 rounded-full transition-all ${
                selected === i ? 'w-8 bg-gradient-aurora' : 'w-1.5 bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
