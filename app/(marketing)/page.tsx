import dynamic from 'next/dynamic';
import { Hero } from '@/components/sections/hero';
import { Destinations } from '@/components/sections/destinations';

// Above-the-fold: Hero + Destinations load eagerly.
// Below-the-fold: stagger-load with skeleton placeholders to keep TTI low.
const SectionSkeleton = () => (
  <div className="relative py-28 md:py-40">
    <div className="mx-auto h-64 w-full max-w-7xl animate-pulse rounded-3xl border border-white/5 bg-card/30 px-6 lg:px-10" />
  </div>
);

const FlightBooking = dynamic(
  () => import('@/components/sections/flight-booking').then((m) => m.FlightBooking),
  { loading: SectionSkeleton },
);
const HotelBooking = dynamic(
  () => import('@/components/sections/hotel-booking').then((m) => m.HotelBooking),
  { loading: SectionSkeleton },
);
const VisaAssistance = dynamic(
  () => import('@/components/sections/visa-assistance').then((m) => m.VisaAssistance),
  { loading: SectionSkeleton },
);
const Packages = dynamic(
  () => import('@/components/sections/packages').then((m) => m.Packages),
  { loading: SectionSkeleton },
);
const WhyUs = dynamic(() => import('@/components/sections/why-us').then((m) => m.WhyUs), {
  loading: SectionSkeleton,
});
const Testimonials = dynamic(
  () => import('@/components/sections/testimonials').then((m) => m.Testimonials),
  { loading: SectionSkeleton },
);
const Founder = dynamic(
  () => import('@/components/sections/founder').then((m) => m.Founder),
  { loading: SectionSkeleton },
);
const Contact = dynamic(
  () => import('@/components/sections/contact').then((m) => m.Contact),
  { loading: SectionSkeleton },
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <Destinations />
      <FlightBooking />
      <HotelBooking />
      <VisaAssistance />
      <Packages />
      <WhyUs />
      <Testimonials />
      <Founder />
      <Contact />
    </>
  );
}
