'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  Briefcase,
  Compass,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Plane,
  Search,
  Settings,
  UserRound,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

const nav = [
  { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { href: '/dashboard/bookings', label: 'My bookings', icon: Briefcase },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { href: '/dashboard/profile', label: 'Profile', icon: UserRound },
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="relative min-h-dvh">
      {/* Backdrop */}
      <div className="absolute inset-0 -z-10 bg-background" aria-hidden />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-20" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 left-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-gradient-aurora opacity-10 blur-3xl"
        aria-hidden
      />

      <div className="grid min-h-dvh grid-cols-1 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside className="hidden border-r border-white/5 bg-background-elevated/40 backdrop-blur-xl lg:flex lg:flex-col">
          <div className="px-6 py-7">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-aurora shadow-aurora">
                <Plane className="h-4 w-4 -rotate-45 text-white" strokeWidth={2.4} />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">
                Wander<span className="text-gradient-aurora">lux</span>
              </span>
            </Link>
          </div>

          <nav className="flex-1 space-y-1 px-4">
            <p className="px-3 py-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Travel
            </p>
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-all',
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

            <p className="mt-6 px-3 py-2 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Account
            </p>
            <SideLink href="/dashboard/profile" icon={Settings} label="Settings" />
            <SideLink href="/dashboard/profile" icon={CreditCard} label="Billing" />
          </nav>

          <div className="m-4 mt-auto rounded-2xl border border-white/10 bg-card/60 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-aurora font-display text-sm font-semibold text-white">
                AM
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">Aria Mendes</p>
                <p className="truncate text-xs text-muted-foreground">aria@studio.co</p>
              </div>
              <Link
                href="/login"
                aria-label="Sign out"
                className="ml-auto grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </aside>

        <div className="flex min-h-dvh flex-col">
          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/5 bg-background/70 px-6 backdrop-blur-xl lg:px-10">
            <div className="relative hidden flex-1 md:block md:max-w-md">
              <label htmlFor="dash-search" className="sr-only">
                Search bookings and destinations
              </label>
              <Search
                aria-hidden
                className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="dash-search"
                type="search"
                placeholder="Search bookings, destinations…"
                className="h-10 pl-11"
              />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Link
                href="/destinations"
                className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-muted-foreground hover:text-foreground md:inline-flex"
              >
                <Compass className="h-3.5 w-3.5" /> Plan a new trip
              </Link>
              <Link
                href="/dashboard/notifications"
                aria-label="Notifications (2 unread)"
                className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              >
                <Bell className="h-4 w-4" />
                <span
                  aria-hidden
                  className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]"
                />
              </Link>
              <Link
                href="/dashboard/profile"
                aria-label="Your profile — Aria Mendes"
                className="grid h-10 w-10 place-items-center rounded-full bg-gradient-aurora font-display text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                AM
              </Link>
            </div>
          </header>

          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 px-6 py-8 outline-none lg:px-10 lg:py-12"
          >
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

function SideLink({ href, icon: Icon, label }: { href: string; icon: typeof LogOut; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm text-muted-foreground transition-all hover:bg-white/[0.04] hover:text-foreground"
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}
