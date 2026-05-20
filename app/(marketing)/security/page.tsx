import type { Metadata } from 'next';
import { LegalDoc } from '@/components/shared/legal-doc';

export const metadata: Metadata = {
  title: 'Security — Wanderlux',
  description: 'How Wanderlux protects your account, your money, and your travel documents.',
};

export default function SecurityPage() {
  return (
    <LegalDoc
      eyebrow="Security"
      title={
        <>
          Engineered for <span className="text-gradient-aurora">quiet trust</span>.
        </>
      }
      description="A summary of the controls we use to keep your account, payments, and travel documents safe."
      updated="May 20, 2026"
      sections={[
        {
          heading: 'Encryption',
          body: (
            <p>
              All traffic is served over TLS 1.3. At rest, your data is encrypted with AES-256 in
              regional databases. Payment instruments are tokenized through Stripe — Wanderlux
              servers never see your raw card.
            </p>
          ),
        },
        {
          heading: 'Authentication',
          body: (
            <p>
              Email + password with optional WebAuthn passkeys, social login via verified providers,
              and one-tap magic links. Two-factor authentication is available on all accounts and
              required for admin staff.
            </p>
          ),
        },
        {
          heading: 'Travel documents',
          body: (
            <p>
              Passport scans and visa documents are stored in a segregated, encrypted vault with
              strict role-based access. Files are auto-purged 90 days after visa decision unless you
              opt to keep them in your dashboard.
            </p>
          ),
        },
        {
          heading: 'Infrastructure',
          body: (
            <p>
              Hosted on Vercel + AWS with isolated environments, daily backups, and 24/7 monitoring.
              Our engineering team follows least-privilege access, code review, and continuous
              dependency auditing.
            </p>
          ),
        },
        {
          heading: 'Responsible disclosure',
          body: (
            <p>
              Found a vulnerability? Email{' '}
              <a className="text-primary" href="mailto:security@wanderlux.com">
                security@wanderlux.com
              </a>{' '}
              with details. We aim to acknowledge within 24 hours and resolve responsibly within 90
              days.
            </p>
          ),
        },
      ]}
    />
  );
}
