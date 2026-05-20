export type Post = {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: 'Destinations' | 'Guides' | 'Editorial' | 'Inside Wanderlux';
  author: string;
  readMinutes: number;
  date: string;
};

export const posts: Post[] = [
  {
    id: 'kyoto-in-shoulder-season',
    title: 'Kyoto in shoulder season — a quieter cherry blossom',
    excerpt:
      'How to get the Sakura at half the crowd: a director’s guide to neighborhood timing, ryokan picks, and the morning trains that locals take.',
    image:
      'https://images.unsplash.com/photo-1493997181344-712f2f19d87a?auto=format&fit=crop&w=1400&q=80',
    category: 'Destinations',
    author: 'Aria Mendes',
    readMinutes: 7,
    date: '2026-04-12',
  },
  {
    id: 'visa-strategy-2026',
    title: 'The 2026 visa strategy for Pakistani passport holders',
    excerpt:
      'A field-tested approach to UK, Schengen, US, and Canada from our visa officers — what we file, in what order, and why.',
    image:
      'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=1400&q=80',
    category: 'Guides',
    author: 'Yusuf Karim',
    readMinutes: 11,
    date: '2026-03-30',
  },
  {
    id: 'maldives-private-islands',
    title: 'Eight private islands worth the long flight',
    excerpt:
      'We chartered seaplanes for two weeks. Here are the eight Maldivian villas that earned the silence they sell.',
    image:
      'https://images.unsplash.com/photo-1540202404-1b927e27fa8b?auto=format&fit=crop&w=1400&q=80',
    category: 'Editorial',
    author: 'Léa Marchand',
    readMinutes: 9,
    date: '2026-03-14',
  },
  {
    id: 'agentic-itineraries',
    title: 'Inside our agentic itinerary engine',
    excerpt:
      'A peek under the hood at how our travel intelligence reasons about weather, season, taste, and your dietary footnotes.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
    category: 'Inside Wanderlux',
    author: 'Muhammad Sami',
    readMinutes: 6,
    date: '2026-02-22',
  },
  {
    id: 'iceland-aurora-window',
    title: 'The 14-day aurora window most travelers miss',
    excerpt:
      'Why mid-November and late February outperform peak winter for Northern Lights — and the cabins we put clients in.',
    image:
      'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1400&q=80',
    category: 'Destinations',
    author: 'Aria Mendes',
    readMinutes: 8,
    date: '2026-02-05',
  },
  {
    id: 'how-we-pack',
    title: 'How a Wanderlux director packs for ten countries',
    excerpt:
      'A field journal of one carry-on, three climates, and the eight items we never travel without.',
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=80',
    category: 'Editorial',
    author: 'Léa Marchand',
    readMinutes: 5,
    date: '2026-01-18',
  },
];
