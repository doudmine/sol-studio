import type { RouteConfig } from '@react-router/dev/routes';

/** SŌL's existing URL shape is preserved; Hydrogen owns /checkout. */
export default [
  { path: '/', file: 'routes/_index.tsx' },
  { path: 'collections', file: 'routes/collections.tsx' },
  { path: 'collections/:handle', file: 'routes/collections.$handle.tsx' },
  { path: 'products/:handle', file: 'routes/products.$handle.tsx' },
  { path: 'inspiration', file: 'routes/inspiration.tsx' },
  { path: 'projects/:handle', file: 'routes/projects.$handle.tsx' },
  { path: 'about', file: 'routes/about.tsx' },
  { path: 'contact', file: 'routes/contact.tsx' },
  { path: 'search', file: 'routes/search.tsx' },
  { path: 'cart', file: 'routes/cart.tsx' },
  { path: '*', file: 'routes/404.tsx' },
] satisfies RouteConfig;
