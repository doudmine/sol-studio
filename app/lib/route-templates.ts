import { defineShopifyRouteTemplates } from '@shopify/hydrogen';

/**
 * SŌL already serves Shopify's standard paths (/collections, /products,
 * /cart, /search), so no overrides are needed yet. Keep the shared manifest
 * because Hydrogen requires the same object in routes, redirects, scripts
 * and predictive search.
 */
export const routeTemplates = defineShopifyRouteTemplates({});
