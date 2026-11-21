import { deriveFacets } from '@/lib/facets';
import { useProducts } from '@/hooks/useCommerce';
import { cn } from '@/lib/cn';
import type { ProductFilters } from '@/types/commerce';

type ArrayFilterKey = 'materials' | 'tones' | 'applications' | 'colors';

interface FilterPanelProps {
  filters: ProductFilters;
  onChange: (filters: ProductFilters) => void;
}

export function FilterPanel({ filters, onChange }: FilterPanelProps) {
  const { data: products } = useProducts();
  const facets = deriveFacets(products);
  const groups: Array<{ key: ArrayFilterKey; label: string; options: Array<{ value: string; label: string; count: number }> }> = [
    { key: 'materials', label: 'Material', options: facets.materials },
    { key: 'tones', label: 'Tone', options: facets.tones },
    { key: 'applications', label: 'Application', options: facets.applications },
    { key: 'colors', label: 'Colour', options: facets.colors },
  ];

  const toggle = (key: ArrayFilterKey, value: string) => {
    const current = filters[key] ?? [];
    onChange({
      ...filters,
      [key]: current.includes(value) ? current.filter((item) => item !== value) : [...current, value],
    });
  };

  const activeCount = groups.reduce(
    (count, group) => count + (filters[group.key]?.length ?? 0),
    0,
  );

  return (
    <div>
      <div className="flex items-center justify-between border-b border-charcoal/20 pb-4 mb-2">
        <p className="micro">Filter {activeCount > 0 && <span className="text-terracotta-ink">({activeCount})</span>}</p>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => onChange({})}
            className="micro link-line text-charcoal/65"
          >
            Clear all
          </button>
        )}
      </div>

      {groups.map((group) => (
        <details key={group.key} className="group border-b border-charcoal/12" open>
          <summary className="flex items-center justify-between py-5 cursor-pointer list-none">
            <span className="micro">{group.label}</span>
            <span className="text-lg leading-none transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <div className="pb-5 space-y-3">
            {group.options.map((option) => {
              const checked = filters[group.key]?.includes(option.value) ?? false;
              return (
                <label key={option.value} className="flex items-center gap-3 text-sm cursor-pointer group/label">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(group.key, option.value)}
                    className="sr-only"
                  />
                  <span
                    className={cn(
                      'w-4 h-4 border shrink-0 grid place-items-center transition-colors',
                      checked ? 'bg-terracotta border-terracotta text-warm-white' : 'border-charcoal/35',
                    )}
                  >
                    {checked && <span className="text-[10px] leading-none">✓</span>}
                  </span>
                  <span className="text-charcoal/70 group-hover/label:text-charcoal transition-colors">{option.label}</span>
                  <span className="ml-auto text-xs text-charcoal/65 tabular-nums">{option.count}</span>
                </label>
              );
            })}
          </div>
        </details>
      ))}
    </div>
  );
}
