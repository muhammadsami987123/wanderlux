import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { HotelBooking } from '@/components/sections/hotel-booking';
import { WhyUs } from '@/components/sections/why-us';

export const metadata: Metadata = {
  title: 'Hotels & Villas — Wanderlux',
  description:
    '8,400+ luxury stays with negotiated room upgrades, late checkouts, and complimentary breakfast.',
};

export default function HotelsPage() {
  return (
    <>
      <PageHero
        eyebrow="Hotels & villas"
        title={
          <>
            Sleep <span className="text-gradient-aurora">somewhere that earns it</span>.
          </>
        }
        description="8,400+ vetted stays — from cliffside aman retreats to single-villa private islands — with member-only perks at check-in."
      />
      <HotelBooking />
      <WhyUs />
    </>
  );
}
