'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Plane, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      role="banner"
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled ? 'pt-2' : 'pt-4',
      )}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div
          className={cn(
            'flex h-16 items-center justify-between gap-4 rounded-full border px-4 transition-all duration-500',
            scrolled
              ? 'border-white/10 bg-background/70 shadow-glass-md backdrop-blur-2xl'
              : 'border-white/[0.06] bg-white/[0.02] backdrop-blur-xl',
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Wanderlux — go to homepage"
            className="group flex items-center gap-2.5 pl-1.5 pr-1 outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-full"
          >
            <span className="relative grid h-8 w-8 place-items-center rounded-full bg-gradient-aurora shadow-aurora">
              <Plane className="h-4 w-4 -rotate-45 text-white" strokeWidth={2.4} />
              <span className="absolute inset-0 rounded-full bg-gradient-aurora opacity-50 blur-md" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight">
              Wander<span className="text-gradient-aurora">lux</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm transition-colors',
                    active
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white/[0.06] border border-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="sm" className="hidden md:inline-flex" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button variant="primary" size="sm" className="hidden sm:inline-flex" asChild>
              <Link href="/signup">
                Start planning
              </Link>
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-4 mt-2 rounded-3xl border border-white/10 bg-background/85 p-4 backdrop-blur-2xl shadow-glass-md"
          >
            <nav aria-label="Mobile primary" className="flex flex-col">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-xl px-4 py-3 text-base transition-colors',
                    pathname === item.href
                      ? 'bg-white/[0.06] text-foreground'
                      : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground',
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                <Button variant="secondary" asChild>
                  <Link href="/login">Sign in</Link>
                </Button>
                <Button variant="primary" asChild>
                  <Link href="/signup">Start planning</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
