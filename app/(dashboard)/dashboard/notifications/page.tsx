import type { Metadata } from 'next';
import {
  Bell,
  Check,
  CreditCard,
  Plane,
  ShieldCheck,
  Sparkles,
  Tag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Notifications — Wanderlux',
};

const accents: Record<string, string> = {
  primary: 'from-primary/30 to-primary/10 text-primary',
  accent: 'from-accent/30 to-accent/10 text-accent',
  success: 'from-success/30 to-success/10 text-success',
  gold: 'from-gold/30 to-gold/10 text-gold',
};

const notifications = [
  {
    id: 1,
    icon: Plane,
    title: 'Flight EK 624 confirmed',
    body: 'Dubai → Athens · departs 21:30 on Jun 18. Online check-in opens 48h prior.',
    time: '2h ago',
    accent: 'primary',
    unread: true,
  },
  {
    id: 2,
    icon: Sparkles,
    title: 'Sofia drafted dining for Santorini',
    body: 'Three options across Oia, Imerovigli, and Pyrgos. Review and pick a favorite.',
    time: '5h ago',
    accent: 'accent',
    unread: true,
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: 'Schengen visa approved',
    body: 'Your multi-entry visa is valid until Dec 2027. Original passport ready for pickup.',
    time: '1d ago',
    accent: 'success',
    unread: false,
  },
  {
    id: 4,
    icon: Tag,
    title: 'Fare drop: Kyoto in October',
    body: 'A 12% fare drop on your saved Tokyo route. Lock it for 14 days at no cost.',
    time: '2d ago',
    accent: 'gold',
    unread: false,
  },
  {
    id: 5,
    icon: CreditCard,
    title: 'Payment receipt · WLX-2410',
    body: '$3,290 charged to •••• 4242. Invoice attached to your records.',
    time: '5d ago',
    accent: 'primary',
    unread: false,
  },
];

export default function NotificationsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="font-display text-4xl font-semibold md:text-5xl">Notifications</h1>
          <p className="mt-2 text-muted-foreground">
            Trip updates, visa decisions, fare drops, and concierge messages.
          </p>
        </div>
        <Button variant="secondary">
          <Check className="h-4 w-4" /> Mark all as read
        </Button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-white/10 bg-card/60 backdrop-blur-xl">
        {notifications.map((n) => (
          <article
            key={n.id}
            className={`flex items-start gap-4 border-b border-white/5 p-5 transition-colors last:border-none hover:bg-white/[0.02] md:p-6 ${
              n.unread ? 'bg-white/[0.015]' : ''
            }`}
          >
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${accents[n.accent]}`}
            >
              <n.icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-medium leading-tight">
                  {n.title}{' '}
                  {n.unread && (
                    <span className="ml-1.5 inline-block h-1.5 w-1.5 align-middle rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                  )}
                </p>
                <span className="shrink-0 text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {n.time}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl">
        <div className="flex items-start gap-3">
          <Bell className="mt-1 h-4 w-4 text-primary" />
          <div>
            <h3 className="text-sm font-medium">Preferences</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose what reaches your inbox — fare drops, concierge messages, visa updates,
              dashboard-only alerts.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
