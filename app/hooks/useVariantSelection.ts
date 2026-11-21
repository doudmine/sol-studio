import { useMemo } from 'react';
import type { Product } from '@/types/commerce';
import { resolveSelection, type ResolvedSelection } from '@/lib/variant-selection';
import { selectionFromParams } from '@/lib/variant-url';

/**
 * Variant state is derived from the URL only — there is no duplicate local
 * selection state, so SSR, refreshes and direct links all agree.
 */
export function useVariantSelection(
  product: Product,
  searchParams: URLSearchParams,
): ResolvedSelection {
  const requested = useMemo(
    () => selectionFromParams(product, searchParams),
    [product, searchParams],
  );
  return useMemo(() => resolveSelection(product, requested), [product, requested]);
}
