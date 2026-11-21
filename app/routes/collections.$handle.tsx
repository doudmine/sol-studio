import { CollectionPage } from '@/pages/CollectionPage';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { CatalogNotice } from '@/components/ui/CatalogNotice';
import { storefrontClientContext } from '@/lib/storefront';
import type { Route } from './+types/collections.$handle';

export async function loader({ context, params }: Route.LoaderArgs) {
  const result = await catalogAdapter.getCollection(
    context.get(storefrontClientContext),
    params.handle ?? '',
  );
  return {
    collection: result.data.collection,
    products: result.data.products,
    errors: result.errors,
  };
}

export default function Collection({ loaderData }: Route.ComponentProps) {
  return (
    <CatalogProvider
      value={{
        collection: loaderData.collection,
        products: loaderData.products,
        errors: loaderData.errors,
      }}
    >
      <CatalogNotice errors={loaderData.errors} />
      <CollectionPage />
    </CatalogProvider>
  );
}
