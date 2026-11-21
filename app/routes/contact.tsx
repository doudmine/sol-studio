import { ContactPage } from '@/pages/ContactPage';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { storefrontClientContext } from '@/lib/storefront';
import type { Route } from './+types/contact';

export async function loader({ context }: Route.LoaderArgs) {
  const result = await catalogAdapter.getHome(context.get(storefrontClientContext));
  return { products: result.data.products, errors: result.errors };
}

export default function Contact({ loaderData }: Route.ComponentProps) {
  return (
    <CatalogProvider value={{ products: loaderData.products, errors: loaderData.errors }}>
      <ContactPage />
    </CatalogProvider>
  );
}
