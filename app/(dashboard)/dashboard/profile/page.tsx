import type { Metadata } from 'next';
import * as React from 'react';
import {
  CreditCard,
  Globe2,
  KeyRound,
  Languages,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const metadata: Metadata = {
  title: 'Profile — Wanderlux',
};

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-4xl font-semibold md:text-5xl">Profile & settings</h1>
        <p className="mt-2 text-muted-foreground">
          Tune what we know about you — and what Sofia uses to plan your next journey.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_2fr]">
        {/* Identity card */}
        <section className="rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-aurora font-display text-xl font-semibold text-white shadow-aurora">
              AM
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-xl font-semibold">Aria Mendes</h2>
              <p className="text-xs text-muted-foreground">Member since Feb 2025</p>
            </div>
          </div>

          <dl className="mt-6 space-y-3 text-sm">
            <Row icon={Plane} label="Lifetime miles" value="84,210" />
            <Row icon={Globe2} label="Countries visited" value="22" />
            <Row icon={ShieldCheck} label="Visas filed" value="6" />
            <Row icon={Sparkles} label="Tier" value="Aurora · Gold" />
          </dl>

          <Button variant="secondary" className="mt-6 w-full">
            Upload avatar
          </Button>
        </section>

        <div className="space-y-6">
          {/* Personal info */}
          <section className="rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl">
            <h2 className="font-display text-xl font-semibold">Personal information</h2>
            <p className="mt-1 text-sm text-muted-foreground">Used on bookings, invoices, and visa filings.</p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First name" defaultValue="Aria" autoComplete="given-name" />
              <Field label="Last name" defaultValue="Mendes" autoComplete="family-name" />
              <Field label="Email" defaultValue="aria@studio.co" type="email" autoComplete="email" />
              <Field label="Phone" defaultValue="+55 11 98212 0911" type="tel" autoComplete="tel" />
              <Field label="Nationality" defaultValue="Brazilian" />
              <Field label="Passport number" defaultValue="FY 3429 187" autoComplete="off" />
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary">Cancel</Button>
              <Button variant="primary">Save changes</Button>
            </div>
          </section>

          {/* Travel preferences */}
          <section className="rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl">
            <h2 className="font-display text-xl font-semibold">Travel preferences</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Sofia uses these to draft your itineraries — be specific.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Select label="Cabin class" options={['Economy', 'Premium Economy', 'Business', 'First']} value="Business" />
              <Select label="Hotel style" options={['Boutique', 'Resort', 'City luxury', 'Heritage']} value="Boutique" />
              <Select label="Trip pace" options={['Slow', 'Moderate', 'Packed']} value="Slow" />
              <Select label="Dietary" options={['None', 'Vegetarian', 'Pescatarian', 'Vegan', 'Halal']} value="Pescatarian" />
            </div>
          </section>

          {/* Security */}
          <section className="rounded-3xl border border-white/10 bg-card/60 p-8 backdrop-blur-xl">
            <h2 className="font-display text-xl font-semibold">Security</h2>
            <div className="mt-6 space-y-4">
              <SecurityRow
                icon={KeyRound}
                title="Password"
                desc="Last changed 4 weeks ago"
                action="Change"
              />
              <SecurityRow
                icon={ShieldCheck}
                title="Two-factor authentication"
                desc="Authenticator app · Enabled"
                action="Manage"
              />
              <SecurityRow
                icon={CreditCard}
                title="Payment methods"
                desc="•••• 4242 · expires 09/28"
                action="Update"
              />
              <SecurityRow
                icon={Languages}
                title="Language & region"
                desc="English (US) · Karachi · USD"
                action="Edit"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
      <span className="inline-flex items-center gap-2 text-muted-foreground">
        <Icon className="h-3.5 w-3.5 text-primary" /> {label}
      </span>
      <span className="font-medium">{value}</span>
    </div>
  );
}

function Field({
  label,
  defaultValue,
  type = 'text',
  autoComplete,
}: {
  label: string;
  defaultValue?: string;
  type?: string;
  autoComplete?: string;
}) {
  const id = `profile-${label.toLowerCase().replace(/\s+/g, '-')}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground"
      >
        {label}
      </label>
      <Input id={id} type={type} defaultValue={defaultValue} autoComplete={autoComplete} />
    </div>
  );
}

function Select({ label, options, value }: { label: string; options: string[]; value: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </span>
      <select
        defaultValue={value}
        className="flex h-11 w-full rounded-xl border border-border bg-background-elevated/60 px-4 text-sm"
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function SecurityRow({
  icon: Icon,
  title,
  desc,
  action,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  action: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 text-primary">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
      <Button variant="ghost" size="sm">
        {action}
      </Button>
    </div>
  );
}
