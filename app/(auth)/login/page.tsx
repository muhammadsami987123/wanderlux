import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthCard } from '@/components/shared/auth-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Github, Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Log in — Wanderlux',
  description: 'Welcome back to your private travel office.',
};

export default function LoginPage() {
  return (
    <AuthCard
      eyebrow="Welcome back"
      title={
        <>
          Step back into your <span className="text-gradient-aurora">travel office</span>.
        </>
      }
      description="Sign in to view bookings, message your concierge, and resume any drafts."
      footer={
        <>
          Don’t have an account?{' '}
          <Link href="/signup" className="text-primary hover:underline">
            Create one
          </Link>
          .
        </>
      }
    >
      <form className="space-y-5" action="#" aria-label="Sign in to Wanderlux">
        <Field label="Email" htmlFor="login-email">
          <Input
            id="login-email"
            name="email"
            type="email"
            placeholder="you@studio.co"
            autoComplete="email"
            inputMode="email"
            required
          />
        </Field>
        <Field
          label="Password"
          htmlFor="login-password"
          trailing={
            <Link href="/forgot-password" className="text-xs text-primary hover:underline">
              Forgot?
            </Link>
          }
        >
          <Input
            id="login-password"
            name="password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            required
          />
        </Field>

        <label className="flex items-center gap-2 text-xs text-muted-foreground">
          <input type="checkbox" className="h-4 w-4 rounded border-white/20 bg-white/[0.04]" />
          Keep me signed in on this device
        </label>

        <Button variant="primary" size="lg" type="submit" className="w-full">
          Sign in
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
          <span className="relative mx-auto block w-fit bg-card/0 px-3 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            or continue with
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
  trailing,
  children,
  htmlFor,
}: {
  label: string;
  trailing?: React.ReactNode;
  children: React.ReactNode;
  htmlFor?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="flex items-center justify-between text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground"
      >
        <span>{label}</span>
        {trailing}
      </label>
      {children}
    </div>
  );
}
