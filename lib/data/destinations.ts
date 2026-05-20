export type Destination = {
  id: string;
  name: string;
  country: string;
  countryCode: string; // ISO 3166-1 alpha-2 for flagcdn
  region: string;
  image: string;
  rating: number;
  reviews: number;
  fromPrice: number;
  nights: number;
  season: string;
  highlights: string[];
  weather: { temp: number; condition: string };
};

export const destinations: Destination[] = [
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    countryCode: 'gr',
    region: 'Europe',
    image:
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=80',
    rating: 4.9,
    reviews: 2841,
    fromPrice: 1290,
    nights: 5,
    season: 'May – Sep',
    highlights: ['Cliffside villas', 'Caldera sunsets', 'Volcanic beaches'],
    weather: { temp: 27, condition: 'Sunny' },
  },
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    countryCode: 'jp',
    region: 'Asia',
    image:
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1600&q=80',
    rating: 4.8,
    reviews: 3120,
    fromPrice: 1840,
    nights: 7,
    season: 'Mar – Apr',
    highlights: ['Cherry blossoms', 'Tea ceremonies', 'Bamboo forests'],
    weather: { temp: 18, condition: 'Clear' },
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    countryCode: 'mv',
    region: 'Indian Ocean',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80',
    rating: 4.9,
    reviews: 4205,
    fromPrice: 2490,
    nights: 6,
    season: 'Nov – Apr',
    highlights: ['Overwater villas', 'Coral reefs', 'Private dinners'],
    weather: { temp: 30, condition: 'Tropical' },
  },
  {
    id: 'reykjavik',
    name: 'Reykjavík',
    country: 'Iceland',
    countryCode: 'is',
    region: 'Europe',
    image:
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80',
    rating: 4.8,
    reviews: 1890,
    fromPrice: 1690,
    nights: 5,
    season: 'Sep – Mar',
    highlights: ['Northern lights', 'Blue Lagoon', 'Glacier hikes'],
    weather: { temp: -2, condition: 'Aurora' },
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    country: 'Morocco',
    countryCode: 'ma',
    region: 'Africa',
    image:
      'https://images.unsplash.com/photo-1597212720291-ec1d1c2b0681?auto=format&fit=crop&w=1600&q=80',
    rating: 4.7,
    reviews: 2104,
    fromPrice: 980,
    nights: 6,
    season: 'Oct – Apr',
    highlights: ['Desert dunes', 'Medina nights', 'Riad spas'],
    weather: { temp: 24, condition: 'Warm' },
  },
  {
    id: 'queenstown',
    name: 'Queenstown',
    country: 'New Zealand',
    countryCode: 'nz',
    region: 'Oceania',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80',
    rating: 4.9,
    reviews: 1675,
    fromPrice: 2210,
    nights: 8,
    season: 'Dec – Feb',
    highlights: ['Fjordland cruises', 'Heli-skiing', 'Vineyard estates'],
    weather: { temp: 12, condition: 'Crisp' },
  },
];
