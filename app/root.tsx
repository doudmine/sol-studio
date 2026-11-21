import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
  useLocation,
  useRouteError,
} from 'react-router';
import { handleShopifyRedirects, handleShopifyRoutes } from '@shopify/hydrogen';
import { Link } from 'react-router';
import stylesheet from '@/styles/index.css?url';
import { cartHandlers } from '@/lib/cart-handlers.server';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { routeTemplates } from '@/lib/route-templates';
import {
  createRequestStorefrontClient,
  envContext,
  storefrontClientContext,
  storefrontRequestContext,
} from '@/lib/storefront';
import { CartProvider } from '@/context/CartContext';
import { CompareProvider } from '@/context/CompareContext';
import { UIProvider, useUI } from '@/context/UIContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NavOverlay } from '@/components/layout/NavOverlay';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { CompareBar } from '@/components/product/CompareBar';
import { CompareTable } from '@/components/product/CompareTable';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Route } from './+types/root';

export const meta: Route.MetaFunction = () => [
  { title: 'SŌL — Material is the beginning.' },
  {
    name: 'description',
    content:
      'SŌL — an experimental architectural materials destination exploring the relationship between surfaces, spaces and contemporary living.',
  },
];

export const links: Route.LinksFunction = () => [
  { rel: 'stylesheet', href: stylesheet },
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
  { rel: 'preconnect', href: 'https://images.unsplash.com' },
];

/**
 * One request lifecycle: Shopify handler routes run BEFORE the framework
 * router; Shopify redirects run only after a framework 404; response headers
 * are applied once at the end.
 */
export const middleware: Route.MiddlewareFunction[] = [
  async ({ context, request }, next) => {
    const env = context.get(envContext) ?? {};
    const storefrontClient = createRequestStorefrontClient(
      request,
      env,
      context.cache,
      context.waitUntil,
    );
    const requestContext = storefrontClient.requestContext;

    const shopifyRoute = handleShopifyRoutes({
      request,
      requestContext,
      storefrontClient,
      routeTemplates,
      handlers: [cartHandlers],
    });
    if (shopifyRoute) return shopifyRoute;

    context.set(storefrontClientContext, storefrontClient);
    context.set(storefrontRequestContext, requestContext);

    const response = await next();
    if (response.status === 404) {
      const redirect = await handleShopifyRedirects({ request, storefrontClient, routeTemplates });
      if (redirect) return redirect;
    }
    requestContext.applyResponseHeaders(response.headers);
    return response;
  },
];

export async function loader({ context }: Route.LoaderArgs) {
  const client = context.get(storefrontClientContext);
  const [cartData, catalog] = await Promise.all([
    cartHandlers.get({ storefrontClient: client }),
    catalogAdapter.getHome(client),
  ]);
  return {
    shopName: catalog.data.shopName,
    cartData,
    collections: catalog.data.collections,
    products: catalog.data.products,
    projects: catalogAdapter.getProjects(),
    catalogErrors: catalog.errors,
  };
}

function ScrollManager() {
  const { pathname } = useLocation();
  const { closeNav } = useUI();
  useEffect(() => {
    closeNav();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, closeNav]);
  return null;
}

/** Preserved from the prototype: AnimatePresence page transitions + reduced motion. */
function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const reduced = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        id="main-content"
        key={location.pathname}
        initial={reduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduced ? undefined : { opacity: 0, y: -8 }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}

function AppShell() {
  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <CompareProvider>
          <UIProvider>
            <ScrollManager />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-deep-black focus:text-warm-white focus:px-5 focus:py-3 focus:micro"
            >
              Skip to content
            </a>
            <Header />
            <PageTransition>
              <Outlet />
            </PageTransition>
            <Footer />
            <NavOverlay />
            <CartDrawer />
            <CompareBar />
            <CompareTable />
          </UIProvider>
        </CompareProvider>
      </CartProvider>
    </MotionConfig>
  );
}

export default function App({ loaderData }: Route.ComponentProps) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <CatalogProvider
          value={{
            collections: loaderData.collections,
            products: loaderData.products,
            projects: loaderData.projects,
            errors: loaderData.catalogErrors,
          }}
        >
          <AppShell />
        </CatalogProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export function ErrorBoundary() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : 'Something went wrong.';
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>SŌL — {message}</title>
        <Links />
      </head>
      <body>
        <div className="shell min-h-[70vh] flex flex-col items-start justify-center pt-40">
          <p className="micro text-terracotta-ink mb-6">Surface not found</p>
          <h1 className="display text-[clamp(3rem,10vw,9rem)] leading-[0.85] mb-8">{message}</h1>
          <Link to="/" className="button-solid">Return to SŌL</Link>
        </div>
        <Scripts />
      </body>
    </html>
  );
}
