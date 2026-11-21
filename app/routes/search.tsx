import { SearchPage } from '@/pages/SearchPage';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { CatalogNotice } from '@/components/ui/CatalogNotice';
import { storefrontClientContext } from '@/lib/storefront';
import type { Route } from './+types/search';

export async function loader({ context, request }: Route.LoaderArgs) {
  const client = context.get(storefrontClientContext);
  const query = new URL(request.url).searchParams.get('q') ?? '';
  const collectionsResult = await catalogAdapter.getCollections(client);
  const result = await catalogAdapter.search(client, query, collectionsResult.data);
  return {
    search: result.data,
    products: result.data.products,
    errors: [...result.errors, ...collectionsResult.errors],
  };
}

export default function Search({ loaderData }: Route.ComponentProps) {
  return (
    <CatalogProvider value={{ products: loaderData.products, search: loaderData.search, errors: loaderData.errors }}>
      <CatalogNotice errors={loaderData.errors} />
      <SearchPage />
    </CatalogProvider>
  );
}
