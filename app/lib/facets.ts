import type { Product } from '@/types/commerce';

export interface FacetOption {
  value: string;
  label: string;
  count: number;
}

const titleCase = (value: string): string =>
  value.replace(/(^|[\s/])([a-z])/g, (_, sep: string, letter: string) => `${sep}${letter.toUpperCase()}`);

function countValues(products: Product[], selector: (product: Product) => string[]): FacetOption[] {
  const counts = new Map<string, number>();
  products.forEach((product) => {
    new Set(selector(product).filter(Boolean)).forEach((value) => {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    });
  });
  return [...counts.entries()]
    .map(([value, count]) => ({ value, label: titleCase(value), count }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

/** Facets are derived from the current Storefront API catalog, never a local copy. */
export function deriveFacets(products: Product[]) {
  return {
    materials: countValues(products, (product) => [product.metafields.material]),
    colors: countValues(products, (product) => [product.metafields.colorFamily]),
    tones: countValues(products, (product) => [product.metafields.tone]),
    textures: countValues(products, (product) => [product.metafields.texture]),
    applications: countValues(products, (product) => product.metafields.application),
    finishes: countValues(products, (product) => product.metafields.finish.split(' / ')),
  };
}
