import type { Metadata } from 'next';
import { PageHero } from '@/components/shared/page-hero';
import { VisaAssistance } from '@/components/sections/visa-assistance';
import { Contact } from '@/components/sections/contact';

export const metadata: Metadata = {
  title: 'Visa Concierge — Wanderlux',
  description:
    'A human visa officer prepares your file — 99% success across US, UK, Schengen, Canada, Australia, UAE.',
};

export default function VisaPage() {
  return (
    <>
      <PageHero
        eyebrow="Visa concierge"
        title={
          <>
            Borders, <span className="text-gradient-aurora">made paperwork-free</span>.
          </>
        }
        description="A real visa officer prepares your application — checklist, embassy strategy, interview prep. 99% success rate."
      />
      <VisaAssistance />
      <Contact />
    </>
  );
}
