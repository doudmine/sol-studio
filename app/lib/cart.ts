import { createCartComponents } from '@shopify/hydrogen/react';
import type { cartHandlers } from './cart-handlers.server';

/**
 * The single cart state system. Typed against the server handlers so custom
 * fragment fields (variant availability) flow into every cart component.
 */
export const { CartProvider, useCart, useSuspenseCart, useCartActions, useCartForm } =
  createCartComponents<typeof cartHandlers>();
