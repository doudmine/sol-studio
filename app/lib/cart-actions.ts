export const OPEN_CART_EVENT = 'sol:open-cart';

interface OpenCartAction {
  configure(options: { handler: () => void | Promise<void> }): void;
}

interface ShopifyWithActions {
  Shopify?: { actions?: { openCart?: OpenCartAction } };
}

let configured = false;
let retryQueued = false;

function configureNow(): boolean {
  if (typeof window === 'undefined') return false;
  const openCart = (window as unknown as ShopifyWithActions).Shopify?.actions?.openCart;
  if (!openCart) return false;
  // Stable handler: dispatch a DOM event instead of closing over component state.
  openCart.configure({ handler: () => window.dispatchEvent(new CustomEvent(OPEN_CART_EVENT)) });
  configured = true;
  return true;
}

/** Registers Shopify's openCart Standard Action once the runtime is available. */
export function configureOpenCartAction(): void {
  if (typeof document === 'undefined' || configured) return;
  if (configureNow()) return;
  if (retryQueued || document.readyState !== 'loading') return;
  retryQueued = true;
  document.addEventListener(
    'DOMContentLoaded',
    () => {
      retryQueued = false;
      configureOpenCartAction();
    },
    { once: true },
  );
}
