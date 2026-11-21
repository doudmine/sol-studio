import { createCartServerHandlers } from '@shopify/hydrogen';

/** Server-only. Registered through handleShopifyRoutes in app/root.tsx. */
export const cartHandlers = createCartServerHandlers();
