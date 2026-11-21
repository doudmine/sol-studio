import type { SortKey } from '@/types/commerce';

const options: Array<{ value: SortKey; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price — low to high' },
  { value: 'price-desc', label: 'Price — high to low' },
  { value: 'title-asc', label: 'Alphabetical' },
];

export function SortSelect({ value, onChange }: { value: SortKey; onChange: (sort: SortKey) => void }) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sort-products" className="micro text-charcoal/65">Sort</label>
      <select
        id="sort-products"
        value={value}
        onChange={(event) => onChange(event.target.value as SortKey)}
        className="border-b border-charcoal/30 bg-transparent py-2 pr-6 text-sm outline-none focus:border-terracotta cursor-pointer"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}
