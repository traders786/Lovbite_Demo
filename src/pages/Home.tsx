import { useEffect } from 'react';
import { Hero } from '../components/Hero';
import { BrandIntro } from '../components/BrandIntro';
import { FeaturedMenu } from '../components/FeaturedMenu';
import { CategoryGrid } from '../components/CategoryGrid';
import { ExperienceSection } from '../components/ExperienceSection';
import { Gallery } from '../components/Gallery';
import { LocationSection } from '../components/LocationSection';

export function Home() {
  useEffect(() => {
    document.title = 'LovBites Café & Kitchen — Dhanbad | Good Food, Great Moments';
  }, []);

  return (
    <main>
      <Hero />
      <BrandIntro />
      <FeaturedMenu />
      <CategoryGrid />
      <ExperienceSection />
      <Gallery />
      <LocationSection />
    </main>
  );
}
