import { HomePage } from '@/pages/HomePage';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { CatalogNotice } from '@/components/ui/CatalogNotice';
import { storefrontClientContext } from '@/lib/storefront';
import type { Route } from './+types/_index';

export async function loader({ context }: Route.LoaderArgs) {
  const client = context.get(storefrontClientContext);
  const result = await catalogAdapter.getHome(client);
  return {
    products: result.data.products,
    featured: result.data.products.filter((product) => product.isFeatured).slice(0, 6),
    errors: result.errors,
  };
}

export default function Index({ loaderData }: Route.ComponentProps) {
  return (
    <CatalogProvider
      value={{ products: loaderData.products, featured: loaderData.featured, errors: loaderData.errors }}
    >
      <CatalogNotice errors={loaderData.errors} />
      <HomePage />
    </CatalogProvider>
  );
}
