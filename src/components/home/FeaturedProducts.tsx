import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useFeaturedProducts } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/ui/Reveal';
import { ProductGrid } from '@/components/product/ProductGrid';

export function FeaturedProducts() {
  const { data: products } = useFeaturedProducts(6);
  const ref = useScrollReveal<HTMLElement>([products.length]);

  return (
    <section ref={ref} className="section-space bg-limestone/45">
      <div className="shell">
        <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-20">
          <div>
            <SectionLabel index="03">Selected surfaces</SectionLabel>
            <h2 className="display text-[clamp(3rem,7vw,7rem)] leading-[0.9] mt-8">
              In the <span className="display-italic text-terracotta-ink">collection.</span>
            </h2>
          </div>
          <Link to="/collections" className="link-line micro flex items-center gap-3 mb-2">
            View all materials <ArrowUpRight size={15} strokeWidth={1.2} />
          </Link>
        </div>

        <ProductGrid products={products} columns={3} showIndex />
      </div>
    </section>
  );
}
