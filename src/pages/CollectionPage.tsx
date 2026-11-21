import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FilterPanel } from '@/components/commerce/FilterPanel';
import { SortSelect } from '@/components/commerce/SortSelect';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useCollection, useFilteredProducts } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { ProductFilters, SortKey } from '@/types/commerce';

export function CollectionPage() {
  const { handle } = useParams<{ handle: string }>();
  const { collection } = useCollection(handle);
  const [filters, setFilters] = useState<ProductFilters>({});
  const [sort, setSort] = useState<SortKey>('featured');
  const { data: products } = useFilteredProducts(
    { ...filters, collections: handle ? [handle] : [] },
    sort,
  );
  const ref = useScrollReveal<HTMLDivElement>([handle, products.length]);

  if (!collection) {
    return (
      <div className="shell pt-48 pb-32 text-center">
        <p className="display text-5xl mb-6">Collection not found.</p>
        <Link to="/collections" className="button-outline">Back to collections</Link>
      </div>
    );
  }

  return (
    <div ref={ref}>
      <header className="relative h-[62vh] min-h-[460px] overflow-hidden bg-deep-black text-warm-white">
        {collection.image && (
          <img src={collection.image.url} srcSet={collection.image.srcSet} sizes="100vw" alt={collection.image.altText ?? collection.title} className="absolute inset-0 w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black/80 via-deep-black/25 to-deep-black/35" />
        <div className="shell relative h-full flex flex-col justify-between pt-32 pb-10 md:pb-14">
          <Link to="/collections" className="micro link-line inline-flex items-center gap-2 w-fit"><ArrowLeft size={14} /> All collections</Link>
          <div>
            <p className="micro text-terracotta-light mb-5">{collection.eyebrow}</p>
            <h1 className="display text-[clamp(3.5rem,10vw,10rem)] leading-[0.86]">{collection.title}</h1>
            <p className="text-sm text-warm-white/70 max-w-xl mt-7 leading-relaxed">{collection.description}</p>
          </div>
        </div>
      </header>

      <section className="shell py-16 md:py-24">
        <div className="grid lg:grid-cols-[0.22fr_0.78fr] gap-12 lg:gap-20">
          <aside className="lg:sticky lg:top-32 h-fit">
            <FilterPanel filters={filters} onChange={setFilters} />
          </aside>
          <div>
            <div className="flex items-center justify-between gap-6 border-b border-charcoal/20 pb-5 mb-10">
              <p className="micro text-charcoal/65">{String(products.length).padStart(2, '0')} surfaces</p>
              <SortSelect value={sort} onChange={setSort} />
            </div>
            {products.length > 0 ? (
              <ProductGrid products={products} columns={3} />
            ) : (
              <div className="py-24 text-center border border-charcoal/15">
                <p className="display text-3xl mb-4">No surfaces match.</p>
                <p className="text-sm text-charcoal/65 mb-8">Adjust the filters to widen your search.</p>
                <button type="button" onClick={() => setFilters({})} className="button-outline">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
