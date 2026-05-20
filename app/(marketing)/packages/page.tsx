import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { Packages } from '@/components/sections/packages';
import { Testimonials } from '@/components/sections/testimonials';

export const metadata: Metadata = {
  title: 'Curated Packages — Wanderlux',
  description:
    'Editorial itineraries scored by our travel directors — honeymoons, sabbaticals, expeditions, family.',
};

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Curated packages"
        title={
          <>
            Journeys, <span className="text-gradient-aurora">written like a film</span>.
          </>
        }
        description="Each itinerary is scored scene-by-scene by our travel directors — flights, stays, dining, transfers, all in one quiet contract."
      />
      <Packages />
      <Testimonials />
    </>
  );
}
