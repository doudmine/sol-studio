import { ProjectPage } from '@/pages/ProjectPage';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { CatalogNotice } from '@/components/ui/CatalogNotice';
import { storefrontClientContext } from '@/lib/storefront';
import type { Route } from './+types/projects.$handle';

export async function loader({ context }: Route.LoaderArgs) {
  const result = await catalogAdapter.getHome(context.get(storefrontClientContext));
  return { products: result.data.products, errors: result.errors };
}

export default function Project({ loaderData }: Route.ComponentProps) {
  return (
    <CatalogProvider value={{ products: loaderData.products, errors: loaderData.errors }}>
      <CatalogNotice errors={loaderData.errors} />
      <ProjectPage />
    </CatalogProvider>
  );
}
