import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarRange,
  CreditCard,
  ShieldCheck,
  Users,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Admin · Overview — Wanderlux',
};

const kpis = [
  { label: 'Bookings (30d)', value: '1,284', delta: '+12.4%', up: true, icon: CalendarRange },
  { label: 'Active users', value: '24,910', delta: '+5.1%', up: true, icon: Users },
  { label: 'Revenue (30d)', value: '$2.84M', delta: '+18.2%', up: true, icon: CreditCard },
  { label: 'Visa success', value: '99.2%', delta: '−0.3%', up: false, icon: ShieldCheck },
];

const recent = [
  { id: 'WLX-2410', traveler: 'Aria Mendes', package: 'Aegean Odyssey', total: '$3,290', status: 'Confirmed' },
  { id: 'WLX-2411', traveler: 'Léa Marchand', package: 'Sakura Trails', total: '$4,490', status: 'Pending' },
  { id: 'WLX-2412', traveler: 'Yusuf Karim', package: 'Sahara Mirage', total: '$2,190', status: 'Confirmed' },
  { id: 'WLX-2413', traveler: 'Hiroko Tanaka', package: 'Fjordlands', total: '$4,890', status: 'Draft' },
  { id: 'WLX-2414', traveler: 'David Mendes', package: 'Aegean Odyssey', total: '$3,290', status: 'Confirmed' },
];

// Faux sparkline path
const spark = 'M 0 30 C 10 28, 20 18, 30 22 S 50 8, 60 14 S 80 6, 100 10 L 100 40 L 0 40 Z';

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Overview</p>
          <h1 className="mt-2 font-display text-4xl font-semibold md:text-5xl">
            Good morning, <span className="text-gradient-aurora">team</span>.
          </h1>
          <p className="mt-2 text-muted-foreground">
            Last 30 days at a glance. Things are quiet — that’s how we like them.
          </p>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-5 backdrop-blur-xl"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-primary/30 to-accent/30 text-primary">
                <k.icon className="h-4 w-4" />
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] ${
                  k.up
                    ? 'border border-success/30 bg-success/10 text-success'
                    : 'border border-destructive/30 bg-destructive/10 text-destructive'
                }`}
              >
                {k.up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {k.delta}
              </span>
            </div>
            <p className="mt-5 font-display text-3xl font-semibold tabular-nums">{k.value}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">{k.label}</p>
            <svg viewBox="0 0 100 40" className="mt-4 h-10 w-full">
              <defs>
                <linearGradient id={`g-${k.label}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={spark} fill={`url(#g-${k.label})`} />
              <path
                d="M 0 30 C 10 28, 20 18, 30 22 S 50 8, 60 14 S 80 6, 100 10"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="1.6"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Charts row (faux) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-xl font-semibold">Revenue</h2>
              <p className="text-xs text-muted-foreground">Daily · last 30 days</p>
            </div>
            <div className="flex gap-2">
              {['7d', '30d', '90d'].map((r, i) => (
                <span
                  key={r}
                  className={`rounded-full border px-3 py-1 text-[0.7rem] uppercase tracking-[0.14em] ${
                    i === 1
                      ? 'border-transparent bg-gradient-aurora text-white'
                      : 'border-white/10 bg-white/[0.04] text-muted-foreground'
                  }`}
                >
                  {r}
                </span>
              ))}
            </div>
          </div>

          <svg viewBox="0 0 600 180" className="mt-6 h-48 w-full">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.55" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* grid */}
            {[0, 1, 2, 3].map((i) => (
              <line
                key={i}
                x1="0"
                x2="600"
                y1={40 + i * 35}
                y2={40 + i * 35}
                stroke="hsl(var(--border))"
                strokeDasharray="2 4"
                strokeWidth="1"
              />
            ))}
            <path
              d="M 0 120 C 40 100, 80 130, 120 110 S 200 60, 240 80 S 320 40, 360 70 S 440 30, 480 50 S 560 20, 600 40 L 600 180 L 0 180 Z"
              fill="url(#area)"
            />
            <path
              d="M 0 120 C 40 100, 80 130, 120 110 S 200 60, 240 80 S 320 40, 360 70 S 440 30, 480 50 S 560 20, 600 40"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="2.2"
            />
          </svg>
        </section>

        <section className="rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl">
          <h2 className="font-display text-xl font-semibold">Top destinations</h2>
          <ol className="mt-5 space-y-3 text-sm">
            {[
              ['Maldives', 412, 95],
              ['Santorini', 348, 78],
              ['Kyoto', 297, 67],
              ['Marrakech', 214, 48],
              ['Reykjavík', 188, 42],
            ].map(([name, count, width]) => (
              <li key={name}>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{name}</span>
                  <span>{count} bookings</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/[0.04]">
                  <div
                    className="h-full rounded-full bg-gradient-aurora"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Recent bookings */}
      <section className="overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/5 p-6">
          <h2 className="font-display text-xl font-semibold">Recent bookings</h2>
          <Link href="/admin/bookings" className="text-sm text-primary">
            See all
          </Link>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-white/[0.02] text-left text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground">
            <tr>
              <Th>Booking</Th>
              <Th>Traveler</Th>
              <Th>Package</Th>
              <Th>Total</Th>
              <Th>Status</Th>
            </tr>
          </thead>
          <tbody>
            {recent.map((r) => (
              <tr key={r.id} className="border-t border-white/5">
                <Td className="font-mono">{r.id}</Td>
                <Td>{r.traveler}</Td>
                <Td className="text-muted-foreground">{r.package}</Td>
                <Td className="font-medium">{r.total}</Td>
                <Td>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.65rem] uppercase tracking-[0.14em] ${
                      r.status === 'Confirmed'
                        ? 'border-success/30 bg-success/10 text-success'
                        : r.status === 'Pending'
                          ? 'border-gold/30 bg-gold/10 text-gold'
                          : 'border-primary/30 bg-primary/10 text-primary'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {r.status}
                  </span>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-6 py-3 font-medium">{children}</th>;
}
function Td({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-6 py-4 ${className}`}>{children}</td>;
}
