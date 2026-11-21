/**
 * Initial market configuration — the ONLY place that declares the default
 * language/country. Change it here (or inject env overrides server-side)
 * when the store gains new markets. Product components never read this;
 * all currency values come from Shopify's MoneyV2 data.
 */
export const DEFAULT_MARKET = {
  language: 'EN',
  country: 'US',
} as const;

export type MarketLanguage = typeof DEFAULT_MARKET.language;
export type MarketCountry = typeof DEFAULT_MARKET.country;
