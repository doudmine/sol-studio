# SŌL Build Blueprint — From Static Prototype to Shopify Hydrogen Storefront

A reusable, phase-by-phase playbook. This documents exactly how the SŌL project was designed, migrated, verified, and connected to a real Shopify development store. Use it as a template for future React + Hydrogen projects.

---

## 0. How to use this document

- Read **Phase 0** before writing code.
- Each phase has: **Goal → Inputs → Work → Verification → Exit criteria**.
- Do not start the next phase until the current phase's exit criteria pass.
- Keep secrets in `.env` (gitignored). Never commit tokens.
- Every phase ends with a commit and a report.

---

## 1. Technology stack and non-negotiables

| Concern | Choice |
|---|---|
| Framework | React Router Framework Mode (SSR), not Declarative mode |
| Commerce library | `@shopify/hydrogen@^2026.10` — a server-handler library, not a framework |
| Data | Shopify Storefront API 2026-10 via `gql()` and `createStorefrontClient` |
| Runtime | Web-standard `fetch` handler; MiniOxygen locally; Oxygen/Workers decision deferred |
| Language | TypeScript strict, React 19, Vite 8, Node `^22.12 \|\| ^24` |
| Styling | Tailwind CSS + design tokens, no component library |
| Animation | GSAP for scroll storytelling; Framer Motion for UI; AnimatePresence for route transitions |
| Package manager | Yarn 1.x (`yarn.lock`) |
| Secrets | Server-only env; private token never imported by client code |

**Rules that never change:**
1. Components never call `gql()` or `client.graphql()` directly.
2. Loaders call a single `CatalogAdapter`; data flows down through context.
3. Cart state comes from Shopify's cart store — no parallel localStorage cart.
4. Prices and totals come from Shopify `MoneyV2`; no client-side money math.
5. Product/variant IDs are Shopify GIDs; no synthetic or positional mappings.
6. Accessibility, reduced motion, keyboard navigation, and focus states are preserved.

---

## 2. Phase map

| Phase | Outcome | Commit in SŌL |
|---|---|---|
| 0 | Architecture, design system, data contracts, stop conditions | `ac547b5` (prototype baseline) |
| 1 | React Router Framework + Hydrogen foundation, server lifecycle | `0a038f1` |
| 2 | Shopify-powered catalog, loaders, adapter, metafields extension | `0a038f1` (combined with Phase 1) |
| 3 | Real variants, URL sync, square-metre calculator | `544c42c` |
| 4 | Shopify cart, persistence, hosted checkout | `ac51af4` |
| 5 | Real development store, Admin importer, market/currency | `077ff25` |

---

## Phase 0 — Discovery, architecture, and contracts

### Goal
Decide the architecture before coding and define the data contracts that all later phases depend on.

### Work
1. **Inspect the environment**: `package.json`, lockfile, Node version, existing git history, available skills/docs.
2. **Confirm constraints**: no Next.js/Astro/Hydrogen v1; React must own the app; no external commerce API until the service seam exists.
3. **Define design tokens**: colors, typefaces, spacing, borders, motion philosophy. For SŌL:
   - Limestone `#EAE5DC`, Charcoal `#252521`, Terracotta `#A66D50`, Concrete `#B9B5AD`, Warm White `#F7F5F0`, Deep Black `#171714`
   - Instrument Serif (display), Manrope (body)
4. **Define domain interfaces** around Shopify concepts:
   - `Product`, `ProductVariant`, `Collection`, `Image`, `MoneyV2`, `ProductMetafields`
   - IDs as GIDs, handles, availability, selectedOptions, prices, metafields
5. **Define service boundaries**:
   - `CatalogAdapter` — only data-access seam
   - `CartService` (temporary in Phase 0), later Hydrogen cart store
6. **Stop conditions**: no server-capable framework, no server request lifecycle, or unresolved credentials.

### Exit criteria
- Written architecture, design tokens, component hierarchy, and interfaces.
- Written list of technical limitations, including what cannot be preserved.
- No code written before approval.

---

## Phase 1 — Framework and Hydrogen foundation

### Goal
Replace a Vite SPA with a server-capable React Router Framework app that can run Hydrogen server handlers.

### Work
1. Add `@react-router/dev`, `react-router` 7.x, `@shopify/hydrogen@2026.10`, MiniOxygen, `@shopify/oxygen-workers-types`.
2. Add `react-router.config.ts` with `ssr: true`, `buildDirectory: 'dist'`, middleware enabled.
3. Create `server.ts` — a plain Web `fetch` handler that provides `env`, `cache`, `waitUntil`.
4. Keep deployment-specific plugins in one file (`deployment/plugins.ts`) so hosting stays flexible.
5. Build root middleware:
   ```
   request
     → create request context + Storefront client
     → handleShopifyRoutes() BEFORE routing
     → framework router
     → handleShopifyRedirects() ONLY after a 404
     → requestContext.applyResponseHeaders()
   ```
6. Render `ShopifyScripts` once in the document (needed later for Standard Actions).
7. Create the per-request Storefront client factory with public/private branches.
8. Move `src/` → `app/`, create route modules with loaders.

### Verification
- `yarn typecheck`, `yarn build`, `hydrogen gql check`
- `GET /api/cart` returns JSON, not a 404 (proves middleware runs)
- SSR HTML contains real route content
- Browser console clean

### Exit criteria
- Server handlers run before routing.
- No client-side env access or private token exposure.
- All routes render through React Router loaders.

---

## Phase 2 — Shopify-powered catalog

### Goal
Make the Storefront API the only catalog source while preserving the premium UI.

### Work
1. Put all `gql()` documents in `app/lib/queries/catalog.ts` with fragments.
2. Add `$country`/`$language` and `@inContext` to catalog queries.
3. Implement `CatalogAdapter` with methods like `getHome`, `getCollections`, `getCollection`, `getProduct`, `getRecommendations`, `search`.
4. Route loaders call the adapter only.
5. Serialize loader results into `CatalogProvider`; rewrite hooks to read context (no `useEffect` fetching).
6. Map metafields into a `ProductMetafields` view model.
7. Create a separated extension mechanism for data Shopify does not provide (coverage per box, tiles per box, origin, documents), with a `demonstrationFields` marker so the UI can label it.
8. Keep editorial content (projects, hero imagery) as local fixtures.

### Verification
- SSR HTML contains real Shopify product titles.
- Browser network log shows **zero** Storefront API calls made by the browser.
- Collections, PDP, search, recommendations render real data.
- `hydrogen gql check` passes.

### Exit criteria
- No local product catalog remains in app source.
- All product data comes through the adapter.
- Missing data and API errors degrade gracefully.

---

## Phase 3 — Product detail, variants, and calculator

### Goal
Make variant selection trustworthy, URL-driven, and based entirely on real Shopify variants.

### Work
1. Implement pure `resolveSelection(product, requested)`:
   - exact option tuple → variant
   - partial URL → derive from first available matching variant
   - invalid combination → fall back + flag for canonicalization
   - no variants → safe empty state
2. Implement symmetric `optionValueState()`:
   - non-existent combination → natively disabled button
   - sold-out but existing value → interactive link with "Sold out" for screen readers
3. Hide the picker for single-variant products.
4. Store selection **only in the URL**; no duplicate local React state.
5. Render option values as real GET links; enhance with guarded `onClick` + `setSearchParams(replace, preventScrollReset)`.
6. Canonicalize partial/invalid direct links with an effect.
7. Keep calculator logic in a Shopify-independent `lib/calculator.ts`:
   ```
   totalArea = requiredArea × (1 + wastePercent / 100)
   boxes = ceil(totalArea / coveragePerBox)
   ```
8. Read coverage/tiles from the selected variant's metafields; label estimates.
9. Expose `data-variant-id` / `data-quantity` for the future cart phase.

### Verification
- Multi-option product: URL updates, price/availability change, refresh restores selection.
- Single-variant product: no picker, status shown.
- Calculator: 30 m² + 10% ÷ 1.44 → 23 boxes; total uses selected variant price.
- Unavailable variant cannot be purchased.

### Exit criteria
- URL is the single source of truth for variant selection.
- No synthetic variants or invented availability.

---

## Phase 4 — Shopify cart and checkout

### Goal
Replace the localStorage cart with Shopify's cart store and hosted checkout.

### Work
1. Extend `createCartServerHandlers()` with a `CartFragment` that adds `availableForSale`.
2. Derive typed bindings once: `createCartComponents<typeof cartHandlers>()`.
3. Seed `CartProvider` from the root loader with the **handler envelope**:
   ```ts
   const result = await cartHandlers.get({ storefrontClient, request });
   return { cartData: result.data }; // { cart, errors }
   ```
   Passing `result` itself is a bug — the store expects `result.data`.
4. Use `useCartForm()` for every mutation:
   - `register("lineId")`, `register("quantity", { interactive: true })`, `register("set")`, `register("increase")`, `register("decrease")`, `register("remove")`
5. Add-to-cart forms submit `merchandiseId` = selected Shopify variant ID and `quantity` = calculator boxes.
6. Display only Shopify-provided costs: `line.cost.totalAmount`, `cart.cost.subtotalAmount`.
7. Validate and render inline errors from `state.errors` and a banner for network/cart errors.
8. Checkout anchor uses `cart.checkoutUrl`; never construct a URL locally.
9. Add `CartSessionGuard` to clear stale/invalid cart cookies safely.
10. Delete the mock cart service, old cart context, and fake checkout page.

### Verification
- Add default quantity, different variant, and calculator quantity.
- Quantity update/remove, multiple lines, refresh persistence, count sync.
- Subtotal matches Shopify exactly.
- Empty cart, invalid merchandise, zero quantity, duplicate submit.
- Checkout URL comes from Shopify.

### Exit criteria
- One cart state system only.
- No client-computed prices.
- Cart survives refresh while the cookie is valid.

---

## Phase 5 — Real development store

### Goal
Point the app at a real store, import the catalog, and keep EN + EUR behavior.

### Work
1. Create a dev store; add the Headless channel (or app) and Storefront private token.
2. Put store domain + storefront ID + tokens in gitignored `.env`.
3. Use **client credentials grant** for Admin access when the app belongs to your own organization:
   ```http
   POST https://{shop}/admin/oauth/access_token
   grant_type=client_credentials
   client_id=...
   client_secret=...
   ```
   This mints a 24h Admin token; no browser OAuth flow needed.
4. Generate an Admin GraphQL importer that reads the original catalog from git history and creates:
   - metafield definitions with `access.storefront: PUBLIC_READ`
   - collections, products, options, variants, prices, SKUs, media metafields
   - publications (products **and collections** must be published)
5. Configure market/currency in one isolated file.
6. Verify Storefront API returns real products, EUR money, and correct availability.

### Verification
- Importer dry-run, then real import (idempotent/skip existing).
- Storefront query: shop name, product titles, EUR prices, metafields, collections.
- App: variant change, calculator, cart totals, refresh, checkout URL.
- Zero console errors, zero broken images.

### Exit criteria
- Storefront data genuinely comes from Shopify.
- Tokens never appear in tracked files or commit diffs.

---

## Architecture blueprint

```
app/
├─ root.tsx                    middleware, ShopifyScripts, providers, document
├─ entry.server.tsx / entry.client.tsx
├─ routes.ts / routes/*        loaders + presentation
├─ lib/
│  ├─ storefront.ts            request-scoped client factory (public/private)
│  ├─ buyer-ip.ts              trusted buyer IP resolution
│  ├─ catalog-adapter.server.ts  ONLY catalog data access
│  ├─ queries/catalog.ts       gql() documents
│  ├─ cart-handlers.server.ts  createCartServerHandlers + fragment
│  ├─ cart.ts                  createCartComponents bindings
│  ├─ catalog-context.tsx      loader data → components
│  ├─ product-extension.ts     demonstration data seam
│  ├─ variant-selection.ts     pure variant resolver
│  ├─ calculator.ts            Shopify-independent quantity math
│  └─ market.ts / i18n.ts      isolated locale/market config
├─ components/                 layout / product / commerce / material / home / ui
├─ context/                    UI + compare state (never cart state)
└─ types/commerce.ts
server.ts                      Web fetch entry
deployment/plugins.ts          only host-specific imports
scripts/import-sol-catalog.mjs Admin API importer
```

### Data flow
```
Request → middleware → Storefront client → loader → CatalogAdapter → gql()
        → loader data → CatalogProvider → hooks → components
Cart: loader seeds CartProvider → useCart/useCartForm → /api/cart → Shopify
```

---

## Data contract used for SŌL

Product-level `custom` metafields:
`material`, `finish`, `dimensions`, `thickness`, `application`, `origin`, `texture`, `color_family`, `surface`, `tone`, `pricing_unit`, `water_absorption`, `slip_resistance`

Variant-level `custom` metafields:
`coverage_per_box` (`number_decimal`), `tiles_per_box` (`number_integer`), optional `variant_finish`

All definitions must set:
```js
access: { storefront: 'PUBLIC_READ' }
```

---

## Reusable verification command set

```bash
yarn typecheck          # react-router typegen + tsc + hydrogen gql check
yarn build              # react-router build (client + SSR)
yarn dev                # vite dev via MiniOxygen
yarn import:catalog --dry-run
yarn import:catalog
```

Browser checks to repeat for every phase:
- route sweep → 0 console errors
- SSR HTML contains expected data
- no browser-side Storefront API calls
- images: 0 broken
- keyboard/focus/reduced motion spot checks
- Lighthouse (A11y / Best Practices / SEO) compared to baseline

---

## Hard-won lessons / pitfalls

| Symptom | Cause | Fix |
|---|---|---|
| Cart empty after reload despite cookie | `initialData` was the handler result, not `result.data` | Pass the `{ cart, errors }` envelope |
| `@inContext(country: FR)` makes `availableForSale: false` | Store-side EU market config incomplete | Use a country context that returns `true`; currency still comes from Shopify |
| `metafieldDefinitionCreate` access denied | Wrong token type / missing owner scopes | Use Admin API token from client credentials grant with `write_products` |
| `publications` query access denied | Missing `read_publications` | Request it, or rely on `write_publications` which includes read |
| `CollectionCreateInput` type mismatch | Actual type is `CollectionInput` | Use correct Admin API 2026 input type |
| `description` invalid on collections | 2026 API uses `descriptionHtml` | Wrap text in `<p>` |
| `sku` invalid in `ProductVariantsBulkInput` | Use `inventoryItem.sku` | Move SKU into inventory item |
| `PublishablePublishInput` undefined | Actual type is `[PublicationInput!]!` | Pass an array |
| Collections missing from Storefront API | Created but not published | Publish collections as well as products |
| All variants sold out after import | Inventory tracked with 0 quantity | Set `inventoryPolicy: CONTINUE` or stock inventory |
| `R6` / stale optimize-deps errors after dep changes | Vite cache | Restart dev server and clear `node_modules/.vite` |
| Hydration mismatch from compare cart | `localStorage` read during initial render | Hydrate storage in `useEffect`, render empty on server |

---

## Commit history of this project

```
077ff25 feat: connect SŌL to Shopify development store
ac51af4 feat: integrate Shopify cart and checkout
544c42c feat: implement Shopify-powered product variant experience
0a038f1 feat: migrate SŌL to Hydrogen and implement Shopify catalog
ac547b5 Build SŌL architectural materials storefront
```

---

## Reuse prompt for a future project

> Build a premium React + TypeScript storefront using React Router Framework Mode and Shopify Hydrogen 2026-10 as a server-handler library. Start by presenting the architecture, design tokens, interfaces, and limitations. Then implement in phases: (1) framework + server lifecycle, (2) Storefront API catalog through a single adapter with loaders, (3) real variant selection with URL sync and a Shopify-independent calculator, (4) Hydrogen cart store with server handlers, cookie persistence, and hosted checkout, (5) connect to a real dev store with a generated Admin GraphQL importer and metafield definitions. Preserve the existing art direction and animations. Verify each phase with typecheck, build, gql check, route sweeps, browser console checks, and baseline comparisons. Do not start the next phase without approval. Never commit secrets.
