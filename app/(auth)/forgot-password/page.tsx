import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthCard } from '@/components/shared/auth-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const metadata: Metadata = {
  title: 'Forgot password — Wanderlux',
  description: 'We’ll email you a secure link to reset your password.',
};

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      eyebrow="Reset"
      title={
        <>
          A link, <span className="text-gradient-aurora">in your inbox</span>.
        </>
      }
      description="Enter your email — we’ll send you a one-time reset link, valid for 30 minutes."
      footer={
        <>
          Remembered it?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Back to sign in
          </Link>
          .
        </>
      }
    >
      <form className="space-y-5" action="#" aria-label="Reset your password">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="forgot-email"
            className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground"
          >
            Email
          </label>
          <Input
            id="forgot-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@studio.co"
            required
          />
        </div>
        <Button variant="primary" size="lg" type="submit" className="w-full">
          Email me a reset link
        </Button>
      </form>
    </AuthCard>
  );
}
