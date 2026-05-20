import * as React from 'react';
import Link from 'next/link';
import { Quote, Star } from 'lucide-react';

interface AuthCardProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthCard({ eyebrow, title, description, children, footer }: AuthCardProps) {
  return (
    <div className="grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-2xl lg:grid-cols-2">
      {/* Left — form */}
      <div className="relative p-8 md:p-12">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-4xl">{title}</h1>
        {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
        <div className="mt-8">{children}</div>
        {footer && <div className="mt-8 text-sm text-muted-foreground">{footer}</div>}
      </div>

      {/* Right — editorial */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 bg-gradient-aurora opacity-90" />
        <div className="absolute inset-0 bg-noise mix-blend-overlay opacity-30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,transparent,rgba(0,0,0,0.4))]" />

        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <p className="font-mono text-xs uppercase tracking-[0.3em] opacity-80">
            Where luxury meets the world
          </p>

          <div className="space-y-6">
            <Quote className="h-10 w-10 opacity-80" />
            <p className="font-display text-2xl leading-snug">
              &ldquo;I booked our honeymoon in 18 minutes. Wanderlux scored it like a film &mdash; every scene
              cued, every emotion intentional.&rdquo;
            </p>
            <div className="flex items-center gap-3 border-t border-white/20 pt-5">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-white/15 font-display text-base font-semibold">
                AM
              </div>
              <div>
                <p className="text-sm font-medium">Aria Mendes</p>
                <p className="text-xs opacity-80">Editorial director · São Paulo</p>
              </div>
              <div className="ml-auto flex gap-0.5 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs opacity-70">
            Trusted by 52,000+ travelers across 120+ countries —{' '}
            <Link href="/about" className="underline-offset-4 hover:underline">
              read our story
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
