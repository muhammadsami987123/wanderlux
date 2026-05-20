import Stripe from 'stripe';

const key = process.env.STRIPE_SECRET_KEY;

if (!key && process.env.NODE_ENV !== 'production') {
  // Soft dev warning — Phase 4 wires the real flow.
  console.warn('[stripe] STRIPE_SECRET_KEY is not set. Stripe calls will fail until configured.');
}

export const stripe = new Stripe(key ?? '', {
  apiVersion: '2024-12-18.acacia',
  typescript: true,
});
