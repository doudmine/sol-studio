import type { Services } from './contracts';
import { MockCartService } from './mock/cart';
import { MockCollectionService } from './mock/collections';
import { MockContentService } from './mock/content';
import { MockProductService } from './mock/products';
import { MockSearchService } from './mock/search';

/**
 * Single composition root. To move to Shopify Hydrogen / Storefront API,
 * swap the mock classes here with GraphQL-backed implementations of the
 * contracts in `services/contracts.ts`. No page or component changes needed.
 */
export const services: Services = {
  products: new MockProductService(),
  collections: new MockCollectionService(),
  cart: new MockCartService(),
  search: new MockSearchService(),
  content: new MockContentService(),
};

export type { Services } from './contracts';
