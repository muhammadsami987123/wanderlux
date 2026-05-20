import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Founder } from '@/components/sections/founder';
import { WhyUs } from '@/components/sections/why-us';
import { Compass, Globe2, HeartHandshake, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — Wanderlux',
  description:
    'Wanderlux is a private travel office in your pocket — AI craftsmanship paired with a 24/7 human concierge.',
};

const values = [
  {
    icon: Sparkles,
    title: 'Cinematic by default',
    body: 'Every itinerary is scored like a film — pacing, tension, release. We design for emotion first.',
  },
  {
    icon: HeartHandshake,
    title: 'Trust, then taste',
    body: 'We refuse to book anything we wouldn’t book for our own family. Editorial first, never algorithmic noise.',
  },
  {
    icon: Compass,
    title: 'Agentic intelligence',
    body: 'AI agents that read your tastes, season, budget, and dietary notes — and write a journey in seconds.',
  },
  {
    icon: Globe2,
    title: 'Borderless service',
    body: 'A real human in 38 languages, awake somewhere on the planet, every minute of the year.',
  },
];

const timeline = [
  { year: '2024', title: 'A studio of one', body: 'Wanderlux is sketched in a Karachi café — half AI lab, half travel atelier.' },
  { year: '2025', title: 'First 500 agents', body: '500+ AI agents built; the booking engine matures into a private concierge.' },
  { year: '2026', title: 'Aurora release', body: 'The platform you see today — cinematic UI, AI itineraries, visa concierge.' },
  { year: '2027', title: 'Atelier global', body: 'Hubs in Dubai, London, NYC, Tokyo. 38 languages. Always answered in <12 minutes.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Wanderlux"
        title={
          <>
            A travel atelier <span className="text-gradient-aurora">scored like a film</span>.
          </>
        }
        description="We pair an AI engineering studio with a five-star concierge mindset to design journeys you couldn’t book yourself."
      />

      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Our values"
            title={<>What we obsess over.</>}
            description="The principles that shape every itinerary, every interface, every interaction."
          />
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {values.map((v) => (
              <article
                key={v.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-aurora opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 text-primary">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <SectionHeading
            eyebrow="Timeline"
            title={
              <>
                From a sketch to a <span className="text-gradient-aurora">global studio</span>.
              </>
            }
          />
          <ol className="mx-auto mt-16 max-w-3xl space-y-6">
            {timeline.map((t, i) => (
              <li
                key={t.year}
                className="relative flex gap-6 rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl md:p-8"
              >
                <div className="flex flex-col items-center">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {t.year}
                  </span>
                  <span className="mt-2 grid h-9 w-9 place-items-center rounded-full bg-gradient-aurora text-xs font-semibold text-white shadow-aurora">
                    0{i + 1}
                  </span>
                </div>
                <div>
                  <h4 className="font-display text-xl font-semibold">{t.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <WhyUs />
      <Founder />
    </>
  );
}
