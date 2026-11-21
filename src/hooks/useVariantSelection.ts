import { useEffect, useMemo, useState } from 'react';
import type { Product, ProductVariant } from '@/types/commerce';

export function useVariantSelection(product: Product) {
  const [selection, setSelection] = useState<Record<string, string>>(() =>
    Object.fromEntries(product.options.map((option) => [option.name, option.values[0]])),
  );

  useEffect(() => {
    setSelection(Object.fromEntries(product.options.map((option) => [option.name, option.values[0]])));
  }, [product]);

  const variant = useMemo<ProductVariant | undefined>(
    () =>
      product.variants.find((candidate) =>
        candidate.selectedOptions.every((option) => selection[option.name] === option.value),
      ),
    [product, selection],
  );

  const select = (name: string, value: string) => {
    setSelection((current) => ({ ...current, [name]: value }));
  };

  return { selection, variant, select };
}
