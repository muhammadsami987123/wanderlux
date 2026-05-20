'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart3,
  Building2,
  CalendarRange,
  CreditCard,
  FileText,
  LayoutDashboard,
  LogOut,
  Plane,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

const nav = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/bookings', label: 'Bookings', icon: CalendarRange },
  { href: '/admin/users', label: 'Users', icon: Users },
  { href: '/admin/packages', label: 'Packages', icon: Building2 },
  { href: '/admin/visa', label: 'Visa apps', icon: ShieldCheck },
  { href: '/admin/revenue', label: 'Revenue', icon: CreditCard },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/cms', label: 'CMS', icon: FileText },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-dvh">
      <div className="absolute inset-0 -z-10 bg-background" aria-hidden />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-15" aria-hidden />

      <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-[240px_1fr]">
        <aside className="hidden border-r border-white/5 bg-background-elevated/40 backdrop-blur-xl lg:flex lg:flex-col">
          <div className="px-5 py-6">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-aurora shadow-aurora">
                <Plane className="h-4 w-4 -rotate-45 text-white" strokeWidth={2.4} />
              </span>
              <div className="leading-tight">
                <p className="font-display text-base font-semibold">
                  Wander<span className="text-gradient-aurora">lux</span>
                </p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Admin · v1.0
                </p>
              </div>
            </Link>
          </div>

          <nav className="flex-1 space-y-1 px-3">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-all',
                    active
                      ? 'bg-gradient-to-r from-primary/15 to-accent/10 text-foreground'
                      : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground',
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="m-3 mt-auto rounded-xl border border-white/10 bg-card/60 p-3">
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-aurora font-display text-xs font-semibold text-white">
                MS
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium">Muhammad Sami</p>
                <p className="truncate text-[0.65rem] text-muted-foreground">Founder</p>
              </div>
              <Link
                href="/login"
                aria-label="Sign out"
                className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>

        <div className="flex min-h-dvh flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/5 bg-background/70 px-6 backdrop-blur-xl lg:px-10">
            <p className="hidden text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground md:block">
              Admin console
            </p>
            <div className="relative flex-1 md:max-w-md">
              <label htmlFor="admin-search" className="sr-only">
                Search the admin console
              </label>
              <Search
                aria-hidden
                className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="admin-search"
                type="search"
                placeholder="Search anything…"
                className="h-10 pl-11"
              />
            </div>
            <div className="ml-auto inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 text-xs text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-glow-pulse" />
                System healthy
              </span>
            </div>
          </header>
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 px-6 py-8 outline-none lg:px-10 lg:py-10"
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
