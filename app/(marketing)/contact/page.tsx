import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { Contact } from '@/components/sections/contact';

export const metadata: Metadata = {
  title: 'Contact — Wanderlux',
  description:
    'A real human concierge online 24/7. Median reply time during business hours is under 12 minutes.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Talk to us"
        title={
          <>
            We answer in <span className="text-gradient-aurora">minutes</span>, not days.
          </>
        }
        description="Five hubs · 38 languages · never asleep. Drop us a note or chat live with a director right now."
      />
      <Contact />
    </>
  );
}
