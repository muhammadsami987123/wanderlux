export const siteConfig = {
  name: 'Wanderlux',
  tagline: 'Where luxury meets the world',
  description:
    'AI-powered global travel platform. Book flights, hotels, visas, and curated luxury packages across 120+ countries.',
  url: 'https://wanderlux.vercel.app',
  ogImage: '/og.jpg',
  links: {
    twitter: 'https://x.com/MSAMIWASEEM1',
    github: 'https://github.com/muhammadsami987123/wanderlux',
    linkedin: 'https://www.linkedin.com/in/muhammad-sami--',
  },
  contact: {
    email: 'hello@wanderlux.com',
    phone: '+92 347 7286878',
    address: 'Karachi, Sindh, Pakistan',
  },
  nav: [
    { label: 'Destinations', href: '/destinations' },
    { label: 'Flights', href: '/flights' },
    { label: 'Hotels', href: '/hotels' },
    { label: 'Visa', href: '/visa' },
    { label: 'Packages', href: '/packages' },
    { label: 'Blog', href: '/blog' },
  ] as const,
  footer: {
    company: [
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQs', href: '/faqs' },
    ],
    explore: [
      { label: 'Destinations', href: '/destinations' },
      { label: 'Flights', href: '/flights' },
      { label: 'Hotels', href: '/hotels' },
      { label: 'Packages', href: '/packages' },
    ],
    account: [
      { label: 'Login', href: '/login' },
      { label: 'Sign up', href: '/signup' },
      { label: 'Dashboard', href: '/dashboard' },
    ],
    legal: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Security', href: '/security' },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
