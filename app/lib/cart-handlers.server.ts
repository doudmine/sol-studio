import { createCartServerHandlers, gql } from '@shopify/hydrogen';

/**
 * Extends Hydrogen's default cart fragment with variant availability so the
 * drawer and cart page can flag lines whose product became unavailable.
 * The fragment must be named `CartFragment` and target `Cart`.
 */
const cartFragment = gql(`
  fragment CartFragment on Cart {
    lines(first: 250) {
      nodes {
        merchandise {
          ... on ProductVariant {
            availableForSale
          }
        }
      }
    }
  }
`);

/** Server-only. Registered through handleShopifyRoutes in app/root.tsx. */
export const cartHandlers = createCartServerHandlers({ fragment: cartFragment });
