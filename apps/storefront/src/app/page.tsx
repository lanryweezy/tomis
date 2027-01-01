import Hero from '@/components/home/Hero';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import EditorialHero from '@/components/home/EditorialHero';
import ColourGrid from '@/components/home/ColourGrid';
import BentoGrid from '@/components/home/BentoGrid';
import Philosophy from '@/components/home/Philosophy';
import CTA from '@/components/home/CTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <MarqueeStrip />
      <EditorialHero />
      <ColourGrid />
      <BentoGrid />
      <Philosophy />
      <CTA />
    </>
  );
}
