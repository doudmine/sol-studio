import type { Services } from './contracts';
import { MockCartService } from './mock/cart';
import { MockContentService } from './mock/content';

/** Catalog reads live in CatalogAdapter; only the transitional mock cart and editorial content remain. */
export const services: Services = {
  cart: new MockCartService(),
  content: new MockContentService(),
};

export type { Services } from './contracts';
