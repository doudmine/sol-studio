import type { Product, ProductVariant } from '@/types/commerce';
import { cn } from '@/lib/cn';

interface VariantSelectorProps {
  product: Product;
  selection: Record<string, string>;
  variant?: ProductVariant;
  select: (name: string, value: string) => void;
}

export function VariantSelector({ product, selection, variant, select }: VariantSelectorProps) {
  return (
    <div className="space-y-8">
      {product.options.map((option) => (
        <fieldset key={option.name}>
          <legend className="micro mb-4">
            {option.name} <span className="text-charcoal/65 ml-2 normal-case tracking-normal">{selection[option.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const available = product.variants.some(
                (candidate) =>
                  candidate.available &&
                  candidate.selectedOptions.some((item) => item.name === option.name && item.value === value),
              );
              const selected = selection[option.name] === value;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => select(option.name, value)}
                  aria-pressed={selected}
                  disabled={!available}
                  className={cn(
                    'min-w-[74px] px-5 py-3 border text-xs transition-all duration-300',
                    selected
                      ? 'border-charcoal bg-charcoal text-warm-white'
                      : 'border-charcoal/25 hover:border-charcoal',
                    !available && 'line-through opacity-35 cursor-not-allowed',
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <p className="micro flex items-center gap-2">
        <span className={cn('w-1.5 h-1.5 rounded-full', variant?.available ? 'bg-terracotta' : 'bg-charcoal/30')} />
        {variant?.available ? 'In stock — ready to ship' : 'Unavailable in this configuration'}
      </p>
    </div>
  );
}
