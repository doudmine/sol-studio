/**
 * Initial market: English + Euro.
 *
 * The store currently returns EUR prices for every country context, but its
 * European Union market reports products as unavailable when @inContext
 * country=FR is sent (a store-side market/shipping configuration issue).
 * Country US is therefore used as the Storefront API context so
 * `availableForSale` is correct; currency is never hardcoded here and still
 * comes from Shopify's MoneyV2.currencyCode (EUR in this store).
 *
 * Once the EU market is fully configured for the products, change `country`
 * to 'FR' here — no component changes are needed.
 */
export const DEFAULT_MARKET = {
  language: 'EN',
  country: 'US',
  currency: 'EUR',
} as const;

export type MarketLanguage = typeof DEFAULT_MARKET.language;
export type MarketCountry = typeof DEFAULT_MARKET.country;
