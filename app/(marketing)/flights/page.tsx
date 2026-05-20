import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { FlightBooking } from '@/components/sections/flight-booking';
import { WhyUs } from '@/components/sections/why-us';

export const metadata: Metadata = {
  title: 'Flights — Wanderlux',
  description:
    'Member fares across 700+ airlines, price-lock for 14 days, AI fare-drop alerts, and a real human at every step.',
};

export default function FlightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Flights"
        title={
          <>
            Cabin classes, <span className="text-gradient-aurora">curated like film stills</span>.
          </>
        }
        description="700+ airlines, member-only fares, and a 14-day price-lock — so you can finalize the rest of the trip without losing the seat."
      />
      <FlightBooking />
      <WhyUs />
    </>
  );
}
