import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router';
import type { Product, ProductVariant } from '@/types/commerce';
import { buildVariantUrl } from '@/lib/variant-url';
import { isSingleVariant, optionValueState } from '@/lib/variant-selection';
import { cn } from '@/lib/cn';

interface VariantSelectorProps {
  product: Product;
  selection: Record<string, string>;
  variant?: ProductVariant;
  onSelect: (name: string, value: string) => void;
}

export function VariantSelector({ product, selection, variant, onSelect }: VariantSelectorProps) {
  const location = useLocation();

  // A single-variant product has nothing to choose; keep only the status line.
  if (isSingleVariant(product)) {
    return (
      <p className="micro flex items-center gap-2">
        <span className={cn('w-1.5 h-1.5 rounded-full', variant?.available ? 'bg-terracotta' : 'bg-charcoal/30')} />
        {variant?.available ? 'In stock — ready to ship' : 'Unavailable'}
      </p>
    );
  }

  return (
    <div className="space-y-8">
      {product.options.map((option) => (
        <fieldset key={option.name}>
          <legend className="micro mb-4">
            {option.name} <span className="text-charcoal/65 ml-2 normal-case tracking-normal">{selection[option.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const state = optionValueState(product, selection, option.name, value);
              const styles = cn(
                'min-w-[74px] px-5 py-3 border text-xs transition-all duration-300',
                state.selected
                  ? 'border-charcoal bg-charcoal text-warm-white'
                  : 'border-charcoal/25 hover:border-charcoal',
                state.exists && !state.available && 'line-through opacity-60',
              );

              if (!state.exists) {
                return (
                  <button
                    key={value}
                    type="button"
                    disabled
                    aria-pressed={state.selected}
                    className={cn(styles, 'opacity-35 cursor-not-allowed line-through')}
                  >
                    {value}
                    <span className="sr-only"> (Unavailable combination)</span>
                  </button>
                );
              }

              const href = buildVariantUrl(
                product,
                { ...selection, [option.name]: value },
                new URLSearchParams(location.search),
              );
              const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
                if (
                  event.defaultPrevented ||
                  event.button !== 0 ||
                  event.metaKey ||
                  event.altKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  (event.currentTarget.target && event.currentTarget.target !== '_self')
                ) {
                  return;
                }
                event.preventDefault();
                onSelect(option.name, value);
              };

              return (
                <Link
                  key={value}
                  to={href}
                  replace
                  preventScrollReset
                  aria-current={state.selected ? 'true' : undefined}
                  data-available={state.available ? 'true' : 'false'}
                  onClick={onClick}
                  className={styles}
                >
                  {value}
                  {!state.available && <span className="sr-only"> (Sold out)</span>}
                </Link>
              );
            })}
          </div>
        </fieldset>
      ))}

      <p className="micro flex items-center gap-2" role="status">
        <span className={cn('w-1.5 h-1.5 rounded-full', variant?.available ? 'bg-terracotta' : 'bg-charcoal/30')} />
        {variant?.available ? 'In stock — ready to ship' : 'Unavailable in this configuration'}
      </p>
    </div>
  );
}
