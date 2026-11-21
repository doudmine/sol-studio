# SŌL — Experimental Architectural Materials eCommerce

A portfolio-quality frontend for a fictional architectural materials brand, built with React + TypeScript + Vite. Editorial art direction meets a Shopify-shaped commerce architecture.

> **Prototype notice:** checkout and sample requests are simulations. No payment details are collected, no orders are placed, and no form data is sent anywhere.

---

## Run locally

```bash
yarn install
yarn dev        # http://localhost:5173
yarn build      # typecheck + production bundle
yarn preview    # serve the production bundle
```

Node 18+ and Yarn 1.x are supported.

---

## Architecture

```
src/
├─ types/commerce.ts        Shopify-shaped domain interfaces
├─ data/                    Mock JSON/TS data (products, collections, projects, media)
├─ services/
│  ├─ contracts.ts          ProductService / CollectionService / CartService /
│  │                        SearchService / ContentService
│  ├─ mock/                 Only layer allowed to touch mock data
│  └─ index.ts              Composition root (dependency injection)
├─ context/                 Cart, Compare, UI overlay state
├─ hooks/                   Commerce hooks, GSAP reveal timelines, variant selection
├─ lib/                     Money, quantity calculator, facets, class helpers
├─ components/              ui / layout / product / commerce / material / home
├─ pages/                   One component per route
├─ router/AppRoutes.tsx     All routes + code splitting
└─ styles/                  Design tokens + global editorial system
```

### The Shopify boundary

Presentation code imports **only** from `services` and `types`. To integrate Shopify Hydrogen / Storefront API later:

1. Implement the interfaces in `services/contracts.ts` with GraphQL calls.
2. Swap the classes in `services/index.ts`.
3. No page, component or hook needs to be rewritten.

Variant-based purchasing is preserved: cart quantity is a **number of boxes**, and the Shopify variant price represents the price per box. Price per m² is derived from `coveragePerBox` in metafields.

---

## Design system

| Token | Value |
|---|---|
| Limestone | `#EAE5DC` |
| Charcoal | `#252521` |
| Terracotta | `#A66D50` |
| Concrete | `#B9B5AD` |
| Warm White | `#F7F5F0` |
| Deep Black | `#171714` |
| Display | Instrument Serif |
| Body | Manrope |

Square corners, hairline borders, oversized editorial typography, asymmetric grids. GSAP drives scroll storytelling; Framer Motion drives UI state. All motion respects `prefers-reduced-motion`.

---

## Routes

`/` · `/collections` · `/collections/:handle` · `/products/:handle` · `/inspiration` · `/projects/:handle` · `/about` · `/contact` · `/search` · `/cart` · `/checkout`

---

## Features

- Full commerce loop: search, facets, sort, variants, area calculator, cart drawer, cart page, persistent cart, simulated checkout.
- Quantity calculator reads coverage, piece count and price from product/variant data. Example: 30 m² + 10% waste ÷ 1.44 m²/box → **23 boxes** → €1,564.
- Material explorer filters by colour, texture, finish, material and application.
- Compare up to three products with a specification table.
- Projects link to the materials used; products link back to projects.
- Technical document previews (no files are downloaded).
- Fully responsive layouts, keyboard navigation, visible focus, skip link, reduced-motion support.

---

## Imagery

Curated architectural photography is served from the Unsplash CDN with responsive `srcSet` candidates, lazy loading below the fold and descriptive alt text. All IDs are verified reachable. Image metadata lives in `src/data/media.ts`.

---

## Known limitations

- Mock services are in-memory plus `localStorage`; there is no backend or commerce API.
- Checkout and sample requests are explicitly labelled demonstrations.
- Documentation links open generated previews; no PDFs are served.
- Imagery depends on an external CDN, so an internet connection is required for photography.
