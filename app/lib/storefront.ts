import { createContext } from 'react-router';
import {
  createShopifyRequestContext,
  createStorefrontClient,
  type CacheInstance,
  type ShopifyRequestContext,
  type StorefrontClient,
} from '@shopify/hydrogen';
import { getBuyerIp } from './buyer-ip';
import { i18n } from './i18n';

export const envContext = createContext<Env>();
export const storefrontClientContext = createContext<StorefrontClient>();
export const storefrontRequestContext = createContext<ShopifyRequestContext>();

export const MOCK_SHOP_DOMAIN = 'grain-course-3124f348.mock.shop';
export const STOREFRONT_API_VERSION = '2026-10';

/**
 * Per-request Storefront client.
 *
 * - No domain / MOCK_SHOP=1 → tokenless public client against mock.shop.
 * - Real domain + private token → private SSR client with a trusted buyer IP.
 * - Real domain + public token only → public client (no metafields/customer data).
 *
 * Private tokens are read only in this server module.
 */
export function createRequestStorefrontClient(
  request: Request,
  env: Env,
  cache: CacheInstance,
  waitUntil: ExecutionContext['waitUntil'],
): StorefrontClient {
  const isMock = !env.PUBLIC_STORE_DOMAIN || env.MOCK_SHOP === '1';
  const storeDomain = env.PUBLIC_STORE_DOMAIN || MOCK_SHOP_DOMAIN;

  if (!isMock && env.PRIVATE_STOREFRONT_API_TOKEN) {
    const requestContext = createShopifyRequestContext({
      request,
      i18n,
      buyerIp: getBuyerIp(request.headers),
    });
    return createStorefrontClient({
      type: 'private',
      requestContext,
      config: {
        storeDomain,
        privateStorefrontToken: env.PRIVATE_STOREFRONT_API_TOKEN,
        storefrontId: env.PUBLIC_STOREFRONT_ID ?? '0',
        apiVersion: STOREFRONT_API_VERSION,
        cache,
        waitUntil,
      },
    });
  }

  const requestContext = createShopifyRequestContext({ request, i18n });
  return createStorefrontClient({
    type: 'public',
    requestContext,
    config: {
      storeDomain,
      publicStorefrontToken: isMock ? undefined : env.PUBLIC_STOREFRONT_API_TOKEN,
      storefrontId: env.PUBLIC_STOREFRONT_ID ?? '0',
      apiVersion: STOREFRONT_API_VERSION,
      cache,
      waitUntil,
    },
  });
}
