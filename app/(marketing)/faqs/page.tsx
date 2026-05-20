'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { PageHero } from '@/components/shared/page-hero';
import { Container } from '@/components/shared/container';
import { Button } from '@/components/ui/button';

type Faq = { q: string; a: string };
type Group = { title: string; items: Faq[] };

const groups: Group[] = [
  {
    title: 'Booking',
    items: [
      {
        q: 'How does Wanderlux compare to a normal booking site?',
        a: 'We combine an AI itinerary engine with a human concierge. You don’t juggle ten tabs — we orchestrate flights, hotels, visas, transfers, and dining in one quiet contract.',
      },
      {
        q: 'Can I lock a fare while I think it through?',
        a: 'Yes — every Wanderlux fare can be price-locked for up to 14 days at no cost. We hold the seat at the agreed price while you finalize the rest of the trip.',
      },
      {
        q: 'Do you do solo trips?',
        a: 'Absolutely. About a third of our trips are solo travelers. Concierge stays the same — five-star.',
      },
    ],
  },
  {
    title: 'Visa & documents',
    items: [
      {
        q: 'What’s your visa success rate?',
        a: 'Across US, UK, Schengen, Canada, Australia, and UAE we run a 99% success rate. A real visa officer prepares your file — checklist, embassy strategy, interview prep.',
      },
      {
        q: 'How long does a typical visa take?',
        a: 'Schengen: 5–10 days · UK: 15 days · US: 2–8 weeks · UAE: 3–5 days · Canada/Australia: 4–8 weeks. We send you a precise timeline upfront.',
      },
    ],
  },
  {
    title: 'Payments & policy',
    items: [
      {
        q: 'How do payments work?',
        a: 'We accept all major cards, ACH, and bank wire for journeys over $10k. A 25% deposit holds a booking; the balance is due 30 days before departure.',
      },
      {
        q: 'What if I need to cancel?',
        a: 'Every itinerary includes optional Wanderlux Flex — a 90% refund up to 14 days before departure on the trip cost (airline fares follow carrier policy).',
      },
    ],
  },
  {
    title: 'Concierge',
    items: [
      {
        q: 'Is the 24/7 concierge actually 24/7?',
        a: 'Yes — five hubs (Karachi, Dubai, London, NYC, Tokyo) cover every timezone. Median reply time during business hours is under 12 minutes.',
      },
      {
        q: 'In what languages?',
        a: 'English, Urdu, Arabic, French, Spanish, Mandarin, Japanese, Italian, German, Portuguese — and 28 more.',
      },
    ],
  },
];

export default function FaqsPage() {
  const [openKey, setOpenKey] = React.useState<string | null>('Booking-0');

  return (
    <>
      <PageHero
        eyebrow="Questions"
        title={
          <>
            Most things, <span className="text-gradient-aurora">answered in plain English</span>.
          </>
        }
        description="Booking, visas, payments, the concierge — everything you’d ask before saying yes."
      />

      <section className="pb-24 md:pb-32">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_2fr]">
            {/* Side nav */}
            <aside
              aria-label="FAQ sections"
              className="sticky top-32 h-fit space-y-2 rounded-3xl border border-white/10 bg-card/60 p-4 backdrop-blur-xl"
            >
              {groups.map((g) => (
                <a
                  key={g.title}
                  href={`#${g.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block rounded-2xl px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground"
                >
                  {g.title}
                </a>
              ))}
            </aside>

            <div className="space-y-12">
              {groups.map((g) => (
                <div key={g.title} id={g.title.toLowerCase().replace(/\s+/g, '-')}>
                  <h2 className="font-display text-3xl font-semibold">{g.title}</h2>
                  <div className="mt-6 space-y-3">
                    {g.items.map((item, i) => {
                      const key = `${g.title}-${i}`;
                      const isOpen = openKey === key;
                      return (
                        <div
                          key={key}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-card/60 backdrop-blur-xl"
                        >
                          <button
                            id={`faq-trigger-${key}`}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`faq-panel-${key}`}
                            onClick={() => setOpenKey(isOpen ? null : key)}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02] focus-visible:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/60"
                          >
                            <span className="font-medium">{item.q}</span>
                            <ChevronDown
                              aria-hidden
                              className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                                isOpen ? 'rotate-180 text-foreground' : ''
                              }`}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                id={`faq-panel-${key}`}
                                role="region"
                                aria-labelledby={`faq-trigger-${key}`}
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                                  {item.a}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Still have questions */}
              <div className="flex flex-col items-start gap-4 rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold">Still have a question?</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Our concierge replies in under 12 minutes during business hours.
                  </p>
                </div>
                <Button variant="primary" asChild>
                  <Link href="/contact">
                    <MessageCircle className="h-4 w-4" /> Chat with a director
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
