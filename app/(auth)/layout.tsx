import Link from 'next/link';
import { Plane } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Ambient backdrop */}
      <div className="absolute inset-0 -z-10 bg-background" aria-hidden />
      <div className="absolute inset-0 -z-10 aurora-bg opacity-80" aria-hidden />
      <div className="absolute inset-0 -z-10 grid-pattern opacity-30" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] -z-10 h-[40rem] w-[40rem] rounded-full bg-gradient-aurora opacity-20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 left-[-10%] -z-10 h-[40rem] w-[40rem] rounded-full bg-gradient-sunset opacity-20 blur-3xl"
        aria-hidden
      />

      {/* Top brand bar */}
      <header className="relative z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-aurora shadow-aurora">
              <Plane className="h-4 w-4 -rotate-45 text-white" strokeWidth={2.4} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              Wander<span className="text-gradient-aurora">lux</span>
            </span>
          </Link>
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
            Back to home
          </Link>
        </div>
      </header>

      <main
        id="main-content"
        tabIndex={-1}
        className="relative flex min-h-[calc(100dvh-6rem)] items-center justify-center px-6 pb-16 pt-6 outline-none lg:px-10"
      >
        {children}
      </main>
    </div>
  );
}
