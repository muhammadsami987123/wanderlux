import type { Metadata } from 'next';
import { LegalDoc } from '@/components/shared/legal-doc';

export const metadata: Metadata = {
  title: 'Privacy Policy — Wanderlux',
  description: 'How Wanderlux collects, stores, and protects your personal information.',
};

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Privacy"
      title={
        <>
          Your data, <span className="text-gradient-aurora">your terms</span>.
        </>
      }
      description="A plain-English summary of how we handle your information. The full legal text follows below."
      updated="May 20, 2026"
      sections={[
        {
          heading: 'What we collect',
          body: (
            <p>
              We collect only what we need to plan and deliver your journey — your contact details,
              passport scans for visa filings, payment data via Stripe, and the preferences you
              share with your concierge. We never sell or rent personal data.
            </p>
          ),
        },
        {
          heading: 'How we use it',
          body: (
            <p>
              Your information is used to confirm bookings, file visa applications, personalize
              itineraries, and notify you about your trip. Optional marketing communications can be
              switched off in your dashboard at any time.
            </p>
          ),
        },
        {
          heading: 'Cookies & analytics',
          body: (
            <p>
              We use first-party cookies to keep you signed in and to remember preferences. Aggregate
              analytics (page views, performance) help us improve the platform — never tied to your
              identity in third-party ad networks.
            </p>
          ),
        },
        {
          heading: 'Data retention',
          body: (
            <p>
              We keep booking and visa records for seven years to comply with financial and consular
              regulations. Account data is removed within 30 days of an erasure request.
            </p>
          ),
        },
        {
          heading: 'Your rights',
          body: (
            <p>
              Access, export, correction, and deletion are available via your dashboard or by
              writing to privacy@wanderlux.com. Where applicable (EU/UK/PK), you may also lodge a
              complaint with your data protection authority.
            </p>
          ),
        },
        {
          heading: 'Contact',
          body: (
            <p>
              Data Protection Office, Wanderlux, Karachi, Pakistan ·{' '}
              <a className="text-primary" href="mailto:privacy@wanderlux.com">
                privacy@wanderlux.com
              </a>
            </p>
          ),
        },
      ]}
    />
  );
}
