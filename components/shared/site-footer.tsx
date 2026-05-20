import Link from 'next/link';
import { Github, Linkedin, Plane, Twitter, Mail, MapPin } from 'lucide-react';
import { Container } from '@/components/shared/container';
import { siteConfig } from '@/lib/site-config';

const groups = [
  { title: 'Company', items: siteConfig.footer.company },
  { title: 'Explore', items: siteConfig.footer.explore },
  { title: 'Account', items: siteConfig.footer.account },
  { title: 'Legal', items: siteConfig.footer.legal },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/5 bg-background-elevated/30">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
        aria-hidden
      />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-gradient-aurora opacity-10 blur-3xl" aria-hidden />

      <Container className="relative py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-aurora shadow-aurora">
                <Plane className="h-4 w-4 -rotate-45 text-white" strokeWidth={2.4} />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">
                Wander<span className="text-gradient-aurora">lux</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-6 space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" /> {siteConfig.contact.email}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" /> {siteConfig.contact.address}
              </div>
            </div>
            <div className="mt-6 flex gap-2">
              <SocialLink href={siteConfig.links.twitter} label="Twitter">
                <Twitter className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={siteConfig.links.github} label="GitHub">
                <Github className="h-4 w-4" />
              </SocialLink>
              <SocialLink href={siteConfig.links.linkedin} label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </SocialLink>
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-foreground/85 transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/5 pt-8 text-sm text-muted-foreground md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Crafted in Karachi. All rights reserved.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.18em]">
            Where luxury meets the world.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function SocialLink({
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
      className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted-foreground transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-foreground"
    >
      {children}
    </Link>
  );
}
