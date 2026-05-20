import type { Metadata } from 'next';
import { LegalDoc } from '@/components/shared/legal-doc';

export const metadata: Metadata = {
  title: 'Terms of Service — Wanderlux',
  description: 'The contract that governs your use of Wanderlux.',
};

export default function TermsPage() {
  return (
    <LegalDoc
      eyebrow="Terms"
      title={
        <>
          The fine print, <span className="text-gradient-aurora">in plain English</span>.
        </>
      }
      description="A summary of the contract between you and Wanderlux when you book or browse with us."
      updated="May 20, 2026"
      sections={[
        {
          heading: 'Acceptance',
          body: (
            <p>
              By creating an account or making a booking, you agree to these terms and our privacy
              policy. If you book on behalf of others, you confirm you have their authority to do so.
            </p>
          ),
        },
        {
          heading: 'Bookings & payment',
          body: (
            <p>
              A 25% deposit holds a booking; the balance is due 30 days before departure. All payments
              are processed via Stripe — Wanderlux never stores raw card details.
            </p>
          ),
        },
        {
          heading: 'Cancellations',
          body: (
            <p>
              Wanderlux Flex (optional, added at checkout) provides a 90% refund up to 14 days before
              departure on trip cost. Airline tickets follow each carrier’s policy and are noted on
              your booking confirmation.
            </p>
          ),
        },
        {
          heading: 'Travel documents',
          body: (
            <p>
              You are responsible for ensuring you carry a valid passport and any required entry
              documents. Our visa concierge will guide and prepare your file — final approval rests
              with the relevant consulate or embassy.
            </p>
          ),
        },
        {
          heading: 'Liability',
          body: (
            <p>
              Wanderlux acts as an intermediary between travelers and operators (airlines, hotels,
              ground services). We carefully select partners but are not liable for acts beyond our
              reasonable control. Our maximum liability is limited to the trip cost.
            </p>
          ),
        },
        {
          heading: 'Governing law',
          body: <p>These terms are governed by the laws of the Islamic Republic of Pakistan.</p>,
        },
      ]}
    />
  );
}
