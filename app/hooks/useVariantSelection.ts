import { useEffect, useMemo, useState } from 'react';
import type { Product, ProductVariant } from '@/types/commerce';

export function useVariantSelection(product: Product, urlSelection: Record<string, string> | null) {
  const defaults = useMemo(
    () => Object.fromEntries(product.options.map((option) => [option.name, option.values[0]])),
    [product],
  );
  const urlKey = urlSelection ? JSON.stringify(urlSelection) : '';

  const [selection, setSelection] = useState<Record<string, string>>(() => ({
    ...defaults,
    ...urlSelection,
  }));

  useEffect(() => {
    setSelection({ ...defaults, ...(urlKey ? JSON.parse(urlKey) : {}) });
  }, [product, defaults, urlKey]);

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
