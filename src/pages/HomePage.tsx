import { Hero } from '@/components/home/Hero';
import { CollectionDiscovery } from '@/components/home/CollectionDiscovery';
import { MaterialSection } from '@/components/home/MaterialSection';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { Storytelling } from '@/components/home/Storytelling';
import { Philosophy } from '@/components/home/Philosophy';

export function HomePage() {
  return (
    <>
      <Hero />
      <CollectionDiscovery />
      <MaterialSection />
      <FeaturedProducts />
      <Storytelling />
      <Philosophy />
    </>
  );
}
