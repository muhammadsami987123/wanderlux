export type Hotel = {
  id: string;
  name: string;
  location: string;
  image: string;
  rating: number;
  reviews: number;
  pricePerNight: number;
  amenities: string[];
  tag: 'Luxury' | 'Boutique' | 'Resort' | 'City';
};

export const hotels: Hotel[] = [
  {
    id: 'aman-tokyo',
    name: 'Aman Tokyo',
    location: 'Tokyo, Japan',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=80',
    rating: 4.9,
    reviews: 1284,
    pricePerNight: 1690,
    amenities: ['Spa', 'Skyline view', 'Onsen', 'Concierge'],
    tag: 'Luxury',
  },
  {
    id: 'soneva-jani',
    name: 'Soneva Jani',
    location: 'Noonu Atoll, Maldives',
    image:
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1400&q=80',
    rating: 4.95,
    reviews: 942,
    pricePerNight: 2890,
    amenities: ['Overwater villa', 'Slide to lagoon', 'Observatory', 'Cinema'],
    tag: 'Resort',
  },
  {
    id: 'la-mamounia',
    name: 'La Mamounia',
    location: 'Marrakech, Morocco',
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80',
    rating: 4.85,
    reviews: 1670,
    pricePerNight: 940,
    amenities: ['Hammam', 'Gardens', 'Michelin dining', 'Pool'],
    tag: 'Boutique',
  },
  {
    id: 'eolo-patagonia',
    name: 'Eolo Patagonia',
    location: 'El Calafate, Argentina',
    image:
      'https://images.unsplash.com/photo-1559508551-44bff1de756b?auto=format&fit=crop&w=1400&q=80',
    rating: 4.88,
    reviews: 612,
    pricePerNight: 1240,
    amenities: ['All-inclusive', 'Glacier tours', 'Horseback', 'Steppe views'],
    tag: 'Resort',
  },
];
