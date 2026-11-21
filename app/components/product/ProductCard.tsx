import { Link } from 'react-router';
import { Check, Plus } from 'lucide-react';
import type { Product } from '@/types/commerce';
import { useCompare } from '@/context/CompareContext';
import { formatMoney } from '@/lib/money';
import { pricePerSquareMetre } from '@/lib/calculator';
import { cn } from '@/lib/cn';

const labelFor = (handle?: string) =>
  handle
    ? handle
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    : '';

export function ProductCard({ product, index, priority = false }: { product: Product; index?: number; priority?: boolean }) {
  const { isComparing, toggle, isFull } = useCompare();
  const comparing = isComparing(product.handle);
  const variant = product.variants.find((item) => item.available) ?? product.variants[0];
  const coverage = variant?.metafields?.coveragePerBox ?? product.metafields.coveragePerBox;
  const isArea = product.metafields.pricingUnit === 'area' && coverage > 0;
  const perSqm = pricePerSquareMetre(variant?.price ?? product.priceRange.minVariantPrice, coverage);

  return (
    <article className="group">
      <div className="relative">
        <Link to={`/products/${product.handle}`} className="image-frame block aspect-[3/4] md:aspect-[4/5]" tabIndex={-1} aria-hidden="true">
          {product.featuredImage && (
            <img
              src={product.featuredImage.url}
              srcSet={product.featuredImage.srcSet}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              alt={product.featuredImage.altText ?? product.title}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              width={900}
              height={1125}
            />
          )}
        </Link>

        {typeof index === 'number' && (
          <span className="absolute top-4 left-4 micro text-warm-white/90 mix-blend-difference">{String(index + 1).padStart(2, '0')}</span>
        )}

        <button
          type="button"
          onClick={() => toggle(product.handle)}
          aria-pressed={comparing}
          aria-label={comparing ? `Remove ${product.title} from comparison` : `Add ${product.title} to comparison`}
          disabled={isFull && !comparing}
          className={cn(
            'absolute right-4 top-4 w-9 h-9 grid place-items-center border transition-colors duration-300',
            comparing
              ? 'bg-terracotta border-terracotta text-warm-white'
              : 'bg-warm-white/85 border-warm-white text-charcoal hover:bg-charcoal hover:text-warm-white',
            isFull && !comparing && 'opacity-40 cursor-not-allowed',
          )}
        >
          {comparing ? <Check size={15} /> : <Plus size={15} />}
        </button>

        {product.isNew && (
          <span className="absolute bottom-4 left-4 micro bg-warm-white px-3 py-2">New arrival</span>
        )}
      </div>

      <div className="pt-5 flex justify-between gap-4">
        <div className="min-w-0">
          <p className="micro text-charcoal/65 mb-2">{labelFor(product.collections[0])}</p>
          <h3 className="display text-[1.75rem] md:text-[2.1rem] leading-none">
            <Link to={`/products/${product.handle}`} className="link-line">{product.title}</Link>
          </h3>
          <p className="text-xs text-charcoal/65 mt-2">{product.metafields.material} · {product.metafields.finish}</p>
        </div>
        <div className="text-right shrink-0">
          {isArea ? (
            <>
              <p className="text-sm tabular-nums">{formatMoney(perSqm)}<span className="micro text-charcoal/65 ml-1">/ m² est.</span></p>
              <p className="micro text-charcoal/65 mt-2">{formatMoney(variant?.price ?? product.priceRange.minVariantPrice)} / box</p>
            </>
          ) : (
            <>
              <p className="text-sm tabular-nums">{formatMoney(variant?.price ?? product.priceRange.minVariantPrice)}</p>
              <p className="micro text-charcoal/65 mt-2">per unit</p>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
