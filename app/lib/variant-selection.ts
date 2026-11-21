import type { Product, ProductVariant } from '@/types/commerce';

export type SelectionStatus = 'resolved' | 'partial' | 'invalid' | 'empty';

export interface ResolvedSelection {
  /** Complete option tuple used for display and canonical URLs. */
  selection: Record<string, string>;
  variant?: ProductVariant;
  status: SelectionStatus;
  /** True when the URL did not describe an exact variant. */
  needsCanonicalUrl: boolean;
}

const matches = (variant: ProductVariant, selection: Record<string, string>, names?: string[]): boolean => {
  const options = names
    ? variant.selectedOptions.filter((option) => names.includes(option.name))
    : variant.selectedOptions;
  if (names && options.length === 0) return false;
  return options.every(
    (option) => selection[option.name] !== undefined && selection[option.name] === option.value,
  );
};

export function defaultSelection(product: Product): Record<string, string> {
  return Object.fromEntries(product.options.map((option) => [option.name, option.values[0]]));
}

/**
 * Resolves a Shopify product's options into one concrete variant.
 * The URL is the source of truth; unknown, partial or impossible selections
 * fall back to the first available variant and are reported for canonicalization.
 */
export function resolveSelection(
  product: Product,
  requested: Record<string, string> | null,
): ResolvedSelection {
  const variants = product.variants;
  if (variants.length === 0) {
    return { selection: defaultSelection(product), status: 'empty', needsCanonicalUrl: false };
  }

  const optionNames = product.options.map((option) => option.name);
  const clean = Object.fromEntries(
    Object.entries(requested ?? {}).filter(
      ([name, value]) =>
        optionNames.includes(name) &&
        product.options.find((option) => option.name === name)?.values.includes(value),
    ),
  );

  const complete = optionNames.every((name) => clean[name] !== undefined);
  const exact = complete ? variants.find((variant) => matches(variant, clean)) : undefined;
  if (exact) {
    return { selection: clean, variant: exact, status: 'resolved', needsCanonicalUrl: false };
  }

  // Partial or invalid: derive a complete, purchasable configuration from the
  // first available variant that satisfies the values we were given.
  const givenNames = Object.keys(clean);
  const candidate =
    (givenNames.length
      ? variants.find((variant) => variant.available && matches(variant, clean, givenNames))
      : undefined) ?? variants.find((variant) => variant.available) ?? variants[0];

  const selection = Object.fromEntries(
    optionNames.map((name) => [name, clean[name] ?? candidate.selectedOptions.find((o) => o.name === name)?.value ?? product.options.find((o) => o.name === name)?.values[0] ?? '']),
  );

  return {
    selection,
    variant: candidate,
    status: complete ? 'invalid' : 'partial',
    needsCanonicalUrl: true,
  };
}

export interface OptionValueState {
  value: string;
  exists: boolean;
  available: boolean;
  selected: boolean;
}

/**
 * Symmetric option state: a value is evaluated against all OTHER selected
 * options, so selecting one value can correctly disable incompatible ones.
 */
export function optionValueState(
  product: Product,
  selection: Record<string, string>,
  optionName: string,
  value: string,
): OptionValueState {
  const otherNames = product.options.map((option) => option.name).filter((name) => name !== optionName);
  const relevant = product.variants.filter((variant) => {
    const otherValues = Object.fromEntries(
      variant.selectedOptions.filter((option) => otherNames.includes(option.name)).map((option) => [option.name, option.value]),
    );
    return otherNames.every((name) => selection[name] === undefined || selection[name] === otherValues[name]);
  });
  const withValue = relevant.filter((variant) =>
    variant.selectedOptions.some((option) => option.name === optionName && option.value === value),
  );

  return {
    value,
    exists: withValue.length > 0,
    available: withValue.some((variant) => variant.available),
    selected: selection[optionName] === value,
  };
}

export function isSingleVariant(product: Product): boolean {
  return product.variants.length <= 1 || product.options.every((option) => option.values.length <= 1);
}
