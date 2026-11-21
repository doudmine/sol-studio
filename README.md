# SŌL — Experimental Architectural Materials eCommerce

A premium editorial storefront built with **React Router Framework Mode (SSR)**, **Shopify Hydrogen 2026-10** and the **Shopify Storefront API**. The catalog is the tokenless `grain-course-3124f348.mock.shop` demo store; SŌL's design system and interactions remain intact.

> **Demo notice:** mock.shop is a demonstration catalog. Its checkout URL is real Shopify-shaped data, but the mock.shop checkout environment **does not process real payments, create real orders, or represent a production store**. No fake payment page is provided.

---

## Run locally

```bash
nvm use 22.23.4        # Node ^22.12 || ^24 required (Vite 8)
yarn install
yarn dev               # http://localhost:5173
yarn typecheck         # react-router typegen + tsc + hydrogen gql check
yarn build             # react-router build (client + SSR server bundle)
yarn preview           # production preview
```

Package manager: **Yarn 1.22.x** (`yarn.lock`). Copy `.env.example` to `.env` to override the store; no credentials are required for mock.shop.

---

## Architecture

```
app/
├─ root.tsx                  request middleware, ShopifyScripts, CartProvider(initialData),
│                            CatalogProvider, global overlays, document shell
├─ entry.server.tsx / entry.client.tsx   Web-standard SSR entry
├─ routes.ts / routes/*      route modules with SSR loaders
├─ lib/
│  ├─ storefront.ts          per-request Storefront client (contexts, cache, waitUntil)
│  ├─ catalog-adapter.server.ts   ONLY catalog data access; used by loaders
│  ├─ queries/catalog.ts     gql() documents and fragments (server-only)
│  ├─ cart-handlers.server.ts     createCartServerHandlers + availability fragment
│  ├─ cart.ts                createCartComponents bindings (single cart store)
│  ├─ cart-actions.ts        Shopify Standard Actions openCart bridge
│  ├─ product-extension.ts   labelled demonstration specs (coverage/tiles per box)
│  ├─ variant-selection.ts   Shopify variant resolution + symmetric option states
│  ├─ money.ts / calculator.ts / facets.ts
├─ components/               layout, product, commerce, material, home, ui
├─ pages/                    presentation (data arrives via loaders/context)
├─ context/                  UI (nav/drawer) and comparison state — no cart state here
└─ types/commerce.ts         Shopify-shaped catalog types
server.ts                    runtime-agnostic Web `fetch` entry
deployment/plugins.ts        only place that imports MiniOxygen; swap for Workers later
react-router.config.ts       SSR + buildDirectory 'dist' + middleware enabled
```

### Request lifecycle

1. `server.ts` creates an Oxygen/Workers-agnostic router context (`env`, `cache`, `waitUntil`).
2. Root middleware creates the per-request Storefront client, runs `handleShopifyRoutes()` **before** routing (cart endpoints, SFAPI proxy, `/checkout`), then `handleShopifyRedirects()` after a 404, and applies request-context response headers.
3. Loaders call `catalogAdapter` (never `gql` directly). Data is serialized into `CatalogProvider`; components never fetch catalog data in the browser.
4. No private token or environment value is imported by client code.

---

## Cart architecture (Phase 4)

- **Single state system:** Hydrogen's cart store from `createCartComponents<typeof cartHandlers>()`. There is no `localStorage` cart, no `CartService`, and no parallel context.
- **Server handlers:** `app/lib/cart-handlers.server.ts` registers `createCartServerHandlers()` at `/api/cart` (GET/POST). A `CartFragment` extension adds `merchandise.availableForSale` for changed-product messaging.
- **Seeding:** the root loader calls `cartHandlers.get({ storefrontClient, request })` and passes the handler envelope (`{ cart, errors }`) as `CartProvider initialData`, so SSR HTML already contains the real cart and no hydration-time fetch is needed.
- **Session:** Shopify's `cart` cookie (token only, `Path=/`, `SameSite=Lax`, ~14 days) is set by the cart handler on create/update. It is never stored in `localStorage`. Refreshes and browser restarts keep the cart while the cookie is valid. A missing or invalid cart id renders an empty cart; `CartSessionGuard` clears stale cookies so the next add creates a fresh cart.
- **Mutations:** line quantity/removal and add-to-cart use `useCartForm()` forms posting to `/api/cart`, with optimistic store updates and server-confirmed reconciliation. Amounts displayed are Shopify's `cost.*` values — no client-side price math.
- **Add to cart:** the product page submits the **selected Shopify variant's `merchandiseId`** and the chosen quantity. The square-metre calculator's computed box count becomes that quantity. `data-shopify-purchase`, `data-variant-id` and `data-quantity` attributes expose the resolved purchase for future integrations.
- **Checkout:** the checkout button is an anchor to `cart.checkoutUrl` returned by Shopify. It is never constructed locally. See the demo notice above.

### Endpoints

| Endpoint | Purpose |
|---|---|
| `GET /api/cart` | Current Shopify cart (cookie-based) |
| `POST /api/cart` | Add / update / remove lines and other cart mutations |
| `/api/{version}/graphql.json` | Hydrogen SFAPI proxy |
| `/checkout` | Owned by Hydrogen (not a SŌL page) |

---

## Catalog data

Products, collections, images, descriptions, variants, options, availability, prices, currency, handles/IDs and recommendations all come from the Storefront API through `CatalogAdapter`. GraphQL is validated by `hydrogen gql check`.

`product-extension.ts` supplies the only non-Shopify catalog data: **coverage per box**, **tiles per box**, origin and technical documents. These are explicitly labelled demonstration values in the UI; a future metafield-backed provider can replace them without changing components. The square-metre calculator (area + waste % → whole boxes) lives in `lib/calculator.ts`, independent of Shopify.

Prices per m² are estimates derived from demonstration coverage and labelled as such. Cart totals always come from Shopify.

---

## Routes

`/` · `/collections` · `/collections/:handle` · `/products/:handle` · `/inspiration` · `/projects/:handle` · `/about` · `/contact` · `/search` · `/cart`

Product variant selection is synchronized with URL search parameters (`?Size=…&Thickness=…&Colour=…`); direct links and refreshes resolve to the correct Shopify variant.

---

## Features

- GSAP scroll storytelling + Framer Motion UI transitions + AnimatePresence route transitions (reduced-motion respected).
- Material Explorer facets derived from the Shopify catalog; three-product comparison.
- Area calculator with waste allowance, whole-box rounding and Shopify-variant pricing.
- Responsive layouts, semantic controls, keyboard support, skip link, visible focus.
- Editorial projects and hero/editorial photography are local content fixtures.

---

## Connecting a real Shopify development store

1. Create a development store with SŌL test products and metafields (`custom.coverage_per_box`, `custom.tiles_per_box`, `custom.material`, `custom.finish`, `custom.dimensions`, `custom.thickness`, `custom.usage`, `custom.origin`).
2. Create a Storefront API token with cart, product and (for metafields) unauthenticated metafield scopes. Keep it server-side.
3. In `.env`: set `PUBLIC_STORE_DOMAIN`, `PUBLIC_STOREFRONT_ID`, `PRIVATE_STOREFRONT_API_TOKEN` (or public token) and `SHOP_ID`; unset `MOCK_SHOP`.
4. Switch `createRequestStorefrontClient()` to a private client using a trusted buyer IP header for your host (Oxygen: `oxygen-buyer-ip`; Cloudflare: `cf-connecting-ip`).
5. Replace `DemonstrationExtensionProvider` with a metafield-backed provider reading product/variant metafields through `CatalogAdapter`.
6. Update `market.ts`/`i18n.ts` for the store's markets and currencies. Money formatting already follows `MoneyV2.currencyCode`.

Hosting is deliberately flexible: `server.ts` is a Web `fetch` handler and all host-specific plugins live in `deployment/plugins.ts` (MiniOxygen locally). Oxygen vs Cloudflare Workers remains a deployment decision.

---

## Known limitations

- mock.shop checkout is non-functional as a real transaction; no payment is collected.
- No unavailable or multi-price variants exist in the mock catalog; those paths are covered by pure resolver tests, not live catalog data.
- Product technical documents are not available (the UI explains this).
- Imagery for hero/editorial sections loads from Unsplash; product imagery comes from Shopify's CDN.
- Lighthouse in this environment reports Accessibility / Best Practices / SEO only (no Performance category); baseline comparisons use those scores plus bundle sizes.
