export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Wanderlux turned a vague honeymoon idea into a 10-day Japan itinerary that felt scripted by a film director. Every transfer, every dinner — flawless.',
    author: 'Aria Mendes',
    role: 'Creative Director',
    location: 'Lisbon, Portugal',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'The visa concierge alone saved us a month of paperwork. We landed in Marrakech with everything pre-cleared. Worth ten times the price.',
    author: 'Daniel Okafor',
    role: 'Founder, North Lab',
    location: 'Lagos, Nigeria',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      "I've booked with the big players for years. Wanderlux is the first that actually feels like a private travel office — but in your pocket.",
    author: 'Sienna Park',
    role: 'Producer',
    location: 'Seoul, South Korea',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
  {
    id: 't4',
    quote:
      'The AI itinerary planner suggested a glacier flight I never would have found. That afternoon became the best day of our trip.',
    author: 'Liam Becker',
    role: 'Architect',
    location: 'Zurich, Switzerland',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
  },
];
