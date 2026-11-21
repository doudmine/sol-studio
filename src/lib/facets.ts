import { products } from '@/data/products';
import type { Product } from '@/types/commerce';

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

const titleCase = (value: string): string =>
  value.replace(/(^|[\s/])([a-z])/g, (_, sep: string, letter: string) => `${sep}${letter.toUpperCase()}`);

function countValues(items: Product[], values: string[]): FacetOption[] {
  const counts = new Map<string, number>();
  items.forEach(() => values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1)));
  return [...counts.entries()]
    .map(([value, count]) => ({ value, label: titleCase(value), count }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

export const facets = {
  materials: countValues(products, products.map((product) => product.metafields.material)),
  colors: countValues(products, products.map((product) => product.metafields.colorFamily)),
  tones: countValues(products, products.map((product) => product.metafields.tone)),
  textures: countValues(products, products.map((product) => product.metafields.texture)),
  applications: countValues(products, products.flatMap((product) => product.metafields.application)),
  finishes: countValues(
    products,
    products.flatMap((product) => product.variants.flatMap((variant) => variant.selectedOptions.map((o) => o.value))),
  ),
};
