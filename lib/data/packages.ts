export type Package = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  duration: string;
  price: number;
  oldPrice?: number;
  inclusions: string[];
  badge?: 'Bestseller' | 'New' | 'Limited' | 'Honeymoon';
  type: 'Solo' | 'Couples' | 'Family' | 'Group';
};

export const packages: Package[] = [
  {
    id: 'aegean-odyssey',
    title: 'Aegean Odyssey',
    subtitle: 'Athens · Mykonos · Santorini',
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1400&q=80',
    duration: '8 days · 7 nights',
    price: 3290,
    oldPrice: 3990,
    inclusions: ['5★ suites', 'Private yacht day', 'Sommelier dinners', 'Sunset cruise'],
    badge: 'Bestseller',
    type: 'Couples',
  },
  {
    id: 'sakura-trails',
    title: 'Sakura Trails',
    subtitle: 'Tokyo · Hakone · Kyoto',
    image:
      'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1400&q=80',
    duration: '10 days · 9 nights',
    price: 4490,
    inclusions: ['Bullet train', 'Ryokan stay', 'Tea ceremony', 'Geisha district tour'],
    badge: 'Honeymoon',
    type: 'Couples',
  },
  {
    id: 'sahara-mirage',
    title: 'Sahara Mirage',
    subtitle: 'Marrakech · Merzouga · Fes',
    image:
      'https://images.unsplash.com/photo-1489493585363-d69421e0edd3?auto=format&fit=crop&w=1400&q=80',
    duration: '7 days · 6 nights',
    price: 2190,
    inclusions: ['Luxury desert camp', 'Camel caravan', 'Riad spas', 'Atlas excursion'],
    badge: 'New',
    type: 'Group',
  },
  {
    id: 'fjordlands',
    title: 'Fjordlands Expedition',
    subtitle: 'Queenstown · Milford · Fiordland',
    image:
      'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1400&q=80',
    duration: '9 days · 8 nights',
    price: 4890,
    inclusions: ['Heli-tour', 'Private fjord cruise', 'Vineyard lunches', 'Adventure guide'],
    badge: 'Limited',
    type: 'Family',
  },
];
