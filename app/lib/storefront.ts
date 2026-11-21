import { createContext } from 'react-router';
import {
  createShopifyRequestContext,
  createStorefrontClient,
  type CacheInstance,
  type ShopifyRequestContext,
  type StorefrontClient,
} from '@shopify/hydrogen';
import { i18n } from './i18n';

export const envContext = createContext<Env>();
export const storefrontClientContext = createContext<StorefrontClient>();
export const storefrontRequestContext = createContext<ShopifyRequestContext>();

export const MOCK_SHOP_DOMAIN = 'grain-course-3124f348.mock.shop';

/**
 * Per-request client factory. Uses the tokenless public client; no private
 * token is ever read in browser code. Cache and waitUntil are supplied by the
 * deployment runtime through the router context, keeping this module
 * runtime-agnostic.
 */
export function createRequestStorefrontClient(
  request: Request,
  env: Env,
  cache: CacheInstance,
  waitUntil: ExecutionContext['waitUntil'],
): StorefrontClient {
  const requestContext = createShopifyRequestContext({ request, i18n });

  return createStorefrontClient({
    type: 'public',
    requestContext,
    config: {
      storeDomain: env.PUBLIC_STORE_DOMAIN || MOCK_SHOP_DOMAIN,
      publicStorefrontToken: env.PUBLIC_STOREFRONT_API_TOKEN,
      storefrontId: env.PUBLIC_STOREFRONT_ID ?? '0',
      cache,
      waitUntil,
    },
  });
}
