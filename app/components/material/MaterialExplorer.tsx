import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { deriveFacets, type FacetOption } from '@/lib/facets';
import { useProducts } from '@/hooks/useCommerce';
import { formatMoney } from '@/lib/money';
import { pricePerSquareMetre } from '@/lib/calculator';
import { cn } from '@/lib/cn';
import type { ProductFilters } from '@/types/commerce';

type CategoryKey = 'colors' | 'textures' | 'finishes' | 'materials' | 'applications';

const categories: Array<{ key: CategoryKey; label: string; index: string }> = [
  { key: 'colors', label: 'Colour', index: '01' },
  { key: 'textures', label: 'Texture', index: '02' },
  { key: 'finishes', label: 'Finish', index: '03' },
  { key: 'materials', label: 'Material', index: '04' },
  { key: 'applications', label: 'Application', index: '05' },
];

export function MaterialExplorer() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('colors');
  const [selected, setSelected] = useState<string | null>(null);

  const { data: catalogProducts } = useProducts();
  const facets = deriveFacets(catalogProducts);
  const options: FacetOption[] = facets[activeCategory];
  const filters = { [activeCategory]: selected ? [selected] : [] } as ProductFilters;
  const results = catalogProducts.filter((product) => {
    const value = product.metafields[activeCategory === 'colors' ? 'colorFamily' : activeCategory === 'materials' ? 'material' : activeCategory === 'textures' ? 'texture' : activeCategory === 'finishes' ? 'finish' : 'application'];
    if (!selected) return true;
    if (activeCategory === 'applications') return product.metafields.application.includes(selected);
    if (activeCategory === 'finishes') return product.metafields.finish.split(' / ').includes(selected);
    return value === selected;
  });

  const chooseCategory = (key: CategoryKey) => {
    setActiveCategory(key);
    setSelected(null);
  };

  return (
    <div className="grid lg:grid-cols-[0.32fr_0.68fr] gap-12 lg:gap-20">
      <div>
        <div className="mb-10">
          <p className="micro text-terracotta-ink mb-4">Interactive index</p>
          <h2 className="display text-[clamp(2.8rem,5vw,5rem)] leading-[0.95]">
            Find your <span className="display-italic">material.</span>
          </h2>
          <p className="text-sm text-charcoal/65 mt-6 max-w-sm leading-relaxed">
            Architecture begins with a decision about surfaces. Filter the collection by the qualities that matter to your space.
          </p>
        </div>

        <div className="border-t border-charcoal/20">
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              onClick={() => chooseCategory(category.key)}
              aria-pressed={activeCategory === category.key}
              className={cn(
                'w-full text-left flex items-center gap-5 py-4 border-b border-charcoal/15 transition-colors duration-300',
                activeCategory === category.key ? 'text-terracotta-ink' : 'hover:text-terracotta-ink',
              )}
            >
              <span className="micro text-charcoal/65">{category.index}</span>
              <span className="display text-2xl">{category.label}</span>
              <ArrowUpRight size={16} strokeWidth={1.2} className={cn('ml-auto transition-opacity', activeCategory === category.key ? 'opacity-100' : 'opacity-0')} />
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-8 max-w-md">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setSelected(selected === option.value ? null : option.value)}
              aria-pressed={selected === option.value}
              className={cn(
                'px-3 py-2 border text-[0.72rem] transition-all duration-300',
                selected === option.value
                  ? 'bg-charcoal text-warm-white border-charcoal'
                  : 'border-charcoal/20 hover:border-charcoal',
              )}
            >
              {option.label} <span className="text-charcoal/65 ml-1">{option.count}</span>
            </button>
          ))}
        </div>
        {selected && (
          <button type="button" onClick={() => setSelected(null)} className="micro link-line mt-6 text-charcoal/65">
            Clear selection ×
          </button>
        )}
      </div>

      <div>
        <div className="flex items-baseline justify-between border-b border-charcoal/20 pb-4 mb-7">
          <span className="micro">{selected ?? 'All materials'}</span>
          <span className="micro text-charcoal/65">{String(results.length).padStart(2, '0')} results</span>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-9" data-stagger>
          {results.slice(0, 9).map((product) => {
            const coverage = product.metafields.coveragePerBox;
            return (
              <Link key={product.handle} to={`/products/${product.handle}`} className="group block">
                <div className="image-frame aspect-[3/4]">
                  {product.featuredImage && (
                    <img src={product.featuredImage.url} alt={product.featuredImage.altText ?? product.title} loading="lazy" />
                  )}
                </div>
                <div className="mt-3 flex justify-between gap-2 items-baseline">
                  <h3 className="text-sm leading-tight link-line">{product.title}</h3>
                  <span className="micro text-charcoal/65 shrink-0">
                    {coverage > 0 ? `${formatMoney(pricePerSquareMetre(product.priceRange.minVariantPrice, coverage))}/m²` : formatMoney(product.priceRange.minVariantPrice)}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {results.length === 0 && (
          <p className="text-sm text-charcoal/65 py-16">No surfaces match that quality. Try another characteristic.</p>
        )}

        <Link to="/collections" className="button-outline mt-12 inline-flex">
          Explore all collections <ArrowUpRight size={15} />
        </Link>
      </div>
    </div>
  );
}
