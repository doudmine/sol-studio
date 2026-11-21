import { CollectionsPage } from '@/pages/CollectionsPage';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { CatalogNotice } from '@/components/ui/CatalogNotice';
import { storefrontClientContext } from '@/lib/storefront';
import type { Route } from './+types/collections';

export async function loader({ context }: Route.LoaderArgs) {
  const result = await catalogAdapter.getCollections(context.get(storefrontClientContext));
  return { collections: result.data, errors: result.errors };
}

export default function Collections({ loaderData }: Route.ComponentProps) {
  return (
    <CatalogProvider value={{ collections: loaderData.collections, errors: loaderData.errors }}>
      <CatalogNotice errors={loaderData.errors} />
      <CollectionsPage />
    </CatalogProvider>
  );
}
