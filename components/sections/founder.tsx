'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Github, Linkedin, Twitter } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { SectionHeading } from '@/components/shared/section-heading';
import { Button } from '@/components/ui/button';

export function Founder() {
  return (
    <section id="founder" className="relative py-28 md:py-40">
      <Container>
        <SectionHeading
          eyebrow="Founder"
          title={
            <>
              A studio of <span className="text-gradient-aurora">one engineer</span>, building for many.
            </>
          }
          description="Wanderlux was started by Muhammad Sami — an AI agent engineer obsessed with smoother travel."
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="absolute -inset-2 -z-10 rounded-[2.5rem] bg-gradient-aurora opacity-20 blur-3xl" aria-hidden />
          <div className="grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-2xl md:grid-cols-[1fr_1.3fr]">
            {/* Portrait */}
            <div className="relative h-80 md:h-auto">
              <div className="absolute inset-0 bg-gradient-aurora opacity-90" />
              <div className="absolute inset-0 bg-noise mix-blend-overlay opacity-30" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center text-white">
                  <p className="font-mono text-xs uppercase tracking-[0.3em] opacity-80">
                    Founder · Engineer
                  </p>
                  <p className="mt-2 font-display text-6xl font-semibold">MS</p>
                  <p className="mt-2 text-sm opacity-80">Karachi, Pakistan</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Letter from the founder
              </p>
              <h3 className="mt-4 font-display text-3xl font-semibold leading-tight">
                &ldquo;Travel should feel like a film score &mdash; every scene cued, every emotion intentional.&rdquo;
              </h3>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                I started Wanderlux because the travel I wanted didn&rsquo;t exist on the open market.
                Booking flights, hotels, and visas was a tab-juggling nightmare. So I built a
                platform that combines my work on AI agents with a deep love for global places —
                designed to feel like a private travel office in your pocket.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <Stat label="AI agents built" value="500+" />
                <Stat label="Deployed projects" value="50+" />
                <Stat label="E-com platforms" value="7+" />
                <Stat label="Languages supported" value="38" />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button variant="primary" asChild>
                  <Link href="/about">
                    Read the full story <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </Button>
                <div className="flex gap-2">
                  <SocialButton href="https://x.com/MSAMIWASEEM1" label="Twitter">
                    <Twitter className="h-4 w-4" />
                  </SocialButton>
                  <SocialButton
                    href="https://www.linkedin.com/in/muhammad-sami--"
                    label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </SocialButton>
                  <SocialButton
                    href="https://github.com/muhammadsami987123"
                    label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </SocialButton>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <div className="font-display text-xl font-semibold">{value}</div>
      <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</div>
    </div>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted-foreground transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-foreground"
    >
      {children}
    </Link>
  );
}
