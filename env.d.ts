/// <reference types="vite/client" />
/// <reference types="react-router" />
/// <reference types="@shopify/oxygen-workers-types" />

import type { CacheInstance } from '@shopify/hydrogen';

declare global {
  /** Variables injected by the deployment runtime (Oxygen, Workers, or Node adapter). */
  interface Env {
    MOCK_SHOP?: string;
    PUBLIC_STORE_DOMAIN?: string;
    PUBLIC_STOREFRONT_ID?: string;
    PUBLIC_STOREFRONT_API_TOKEN?: string;
    PRIVATE_STOREFRONT_API_TOKEN?: string;
    PUBLIC_LANGUAGE?: string;
    PUBLIC_COUNTRY?: string;
    SHOP_ID?: string;
    PUBLIC_CHECKOUT_DOMAIN?: string;
  }
}

type HydrogenRouterContext = {
  cache: CacheInstance;
  env: Env;
  waitUntil: ExecutionContext['waitUntil'];
};

declare module 'react-router' {
  interface AppLoadContext extends HydrogenRouterContext {}
  interface RouterContextProvider extends HydrogenRouterContext {}
}

export {};
