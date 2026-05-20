import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock } from 'lucide-react';
import { PageHero } from '@/components/shared/page-hero';
import { Container } from '@/components/shared/container';
import { posts } from '@/lib/data/posts';

export const metadata: Metadata = {
  title: 'Field Notes — Wanderlux Blog',
  description:
    'Editorial dispatches from our travel directors — destinations, visa strategy, packing journals, and what we’re building.',
};

const categories = ['All', 'Destinations', 'Guides', 'Editorial', 'Inside Wanderlux'];

export default function BlogPage() {
  const [hero, ...rest] = posts;
  return (
    <>
      <PageHero
        eyebrow="Field notes"
        title={
          <>
            Dispatches from <span className="text-gradient-aurora">our directors</span>.
          </>
        }
        description="The journal we keep on the road — destinations we love, strategy we trust, and what we’re building behind the curtain."
      />

      <section className="pb-24 md:pb-32">
        <Container>
          {/* Categories */}
          <div className="mb-12 flex flex-wrap gap-2">
            {categories.map((c, i) => (
              <span
                key={c}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] ${
                  i === 0
                    ? 'border-transparent bg-gradient-aurora text-white shadow-aurora'
                    : 'border-white/10 bg-white/[0.03] text-muted-foreground'
                }`}
              >
                {c}
              </span>
            ))}
          </div>

          {/* Hero post */}
          <Link
            href={`/blog/${hero.id}`}
            className="group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-xl lg:grid-cols-[1.3fr_1fr]"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto">
              <Image
                src={hero.image}
                alt={hero.title}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-background/20 to-transparent" />
            </div>
            <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> {hero.category}
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
                {hero.title}
              </h2>
              <p className="leading-relaxed text-muted-foreground">{hero.excerpt}</p>
              <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>{hero.author} · {new Date(hero.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {hero.readMinutes} min</span>
              </div>
              <span className="inline-flex items-center gap-1 text-sm text-primary">
                Read the piece <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>

          {/* Rest */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <Link
                key={p.id}
                href={`/blog/${p.id}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-white/20"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-background/60 px-3 py-1 text-[0.7rem] uppercase tracking-[0.14em] backdrop-blur">
                    {p.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-semibold leading-snug">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                    {p.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-5 text-xs text-muted-foreground">
                    <span>{p.author}</span>
                    <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {p.readMinutes} min</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
