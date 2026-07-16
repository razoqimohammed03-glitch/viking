import { Metadata } from 'next';
import { Hero } from '@/components/sections/hero';
import { Categories } from '@/components/sections/categories';
import { FeaturedServices } from '@/components/sections/featured-services';
import { HowItWorks } from '@/components/sections/how-it-works';
import { BeforeAfter } from '@/components/sections/before-after';
import { Reviews } from '@/components/sections/reviews';
import { Trust } from '@/components/sections/trust';
import { Faq } from '@/components/sections/faq';
import { FinalCta } from '@/components/sections/final-cta';

export const metadata: Metadata = {
  title: 'Viking Textilvård – Professionell textilvård online',
  description:
    'Boka sofftvätt, mattvätt och möbelrengöring enkelt online. Ange ditt postnummer för priser direkt.',
  openGraph: {
    title: 'Viking Textilvård',
    description: 'Professionell textilvård som att handla online.',
    url: 'https://vikingtextilvard.se',
    siteName: 'Viking Textilvård',
    images: [{ url: 'https://vikingtextilvard.se/og-image.jpg' }],
    locale: 'sv_SE',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedServices />
      <HowItWorks />
      <BeforeAfter />
      <Reviews />
      <Trust />
      <Faq />
      <FinalCta />
    </>
  );
}