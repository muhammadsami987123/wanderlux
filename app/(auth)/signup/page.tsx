import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthCard } from '@/components/shared/auth-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Github, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sign up — Wanderlux',
  description: 'Create your Wanderlux account in under a minute.',
};

const perks = [
  'Member-only flight & hotel rates',
  '14-day price-lock on all fares',
  '24/7 concierge in 38 languages',
];

export default function SignupPage() {
  return (
    <AuthCard
      eyebrow="Create account"
      title={
        <>
          Open your private <span className="text-gradient-aurora">travel office</span>.
        </>
      }
      description="It takes under a minute. No card required."
      footer={
        <>
          Already with us?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Sign in
          </Link>
          .
        </>
      }
    >
      <form className="space-y-5" action="#" aria-label="Create your Wanderlux account">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="First name" htmlFor="signup-first">
            <Input id="signup-first" name="firstName" autoComplete="given-name" placeholder="Aria" required />
          </Field>
          <Field label="Last name" htmlFor="signup-last">
            <Input id="signup-last" name="lastName" autoComplete="family-name" placeholder="Mendes" required />
          </Field>
        </div>
        <Field label="Email" htmlFor="signup-email">
          <Input
            id="signup-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="aria@studio.co"
            required
          />
        </Field>
        <Field label="Password" htmlFor="signup-password">
          <Input
            id="signup-password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 12 characters"
            minLength={12}
            required
            aria-describedby="signup-password-hint"
          />
          <p id="signup-password-hint" className="mt-1 text-[0.65rem] text-muted-foreground">
            Use at least 12 characters — mix of letters, numbers, symbols.
          </p>
        </Field>

        <ul className="space-y-1.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs text-muted-foreground">
          {perks.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-success" /> {p}
            </li>
          ))}
        </ul>

        <Button variant="primary" size="lg" type="submit" className="w-full">
          Create my account
        </Button>

        <p className="text-[0.7rem] leading-relaxed text-muted-foreground">
          By creating an account you agree to our{' '}
          <Link href="/terms" className="text-foreground/80 hover:underline">
            Terms
          </Link>{' '}
          and{' '}
          <Link href="/privacy" className="text-foreground/80 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
          <span className="relative mx-auto block w-fit bg-card/0 px-3 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            or sign up with
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="secondary" type="button">
            <Mail className="h-4 w-4" /> Google
          </Button>
          <Button variant="secondary" type="button">
            <Github className="h-4 w-4" /> GitHub
          </Button>
        </div>
      </form>
    </AuthCard>
  );
}

function Field({
  label,
  children,
  htmlFor,
}: {
  label: string;
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
