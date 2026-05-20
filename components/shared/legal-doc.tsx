import * as React from 'react';
import { PageHero } from '@/components/shared/page-hero';
import { Container } from '@/components/shared/container';

export type LegalSection = { heading: string; body: React.ReactNode };

interface LegalDocProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  updated: string;
  sections: LegalSection[];
}

export function LegalDoc({ eyebrow, title, description, updated, sections }: LegalDocProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} />
      <section className="pb-24 md:pb-32">
        <Container>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr_2.5fr]">
            <aside className="sticky top-32 h-fit space-y-1 rounded-3xl border border-white/10 bg-card/60 p-4 backdrop-blur-xl">
              <p className="px-3 py-2 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                Last updated · {updated}
              </p>
              <div className="h-px bg-white/10" />
              {sections.map((s, i) => (
                <a
                  key={s.heading}
                  href={`#s-${i}`}
                  className="block rounded-2xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground"
                >
                  {i + 1}. {s.heading}
                </a>
              ))}
            </aside>
            <article className="space-y-10 rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl md:p-12">
              {sections.map((s, i) => (
                <section key={s.heading} id={`s-${i}`} className="scroll-mt-32">
                  <h2 className="font-display text-2xl font-semibold">
                    {i + 1}. {s.heading}
                  </h2>
                  <div className="prose prose-invert mt-4 max-w-none text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
