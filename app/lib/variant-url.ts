import type { Product } from '@/types/commerce';

/** Selected options are carried in the product URL so links work without JS. */
export function selectionFromParams(
  product: Product,
  params: URLSearchParams,
): Record<string, string> | null {
  const selected: Record<string, string> = {};
  let found = false;
  product.options.forEach((option) => {
    const value = params.get(option.name);
    if (value && option.values.includes(value)) {
      selected[option.name] = value;
      found = true;
    }
  });
  return found ? selected : null;
}

export function buildVariantParams(
  product: Product,
  selection: Record<string, string>,
  base: URLSearchParams,
): URLSearchParams {
  const params = new URLSearchParams(base);
  product.options.forEach((option) => params.delete(option.name));
  Object.entries(selection).forEach(([name, value]) => params.set(name, value));
  return params;
}

export function buildVariantUrl(
  product: Product,
  selection: Record<string, string>,
  base: URLSearchParams,
): string {
  const query = buildVariantParams(product, selection, base).toString();
  return `/products/${product.handle}${query ? `?${query}` : ''}`;
}
