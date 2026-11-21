import { ProductPage } from '@/pages/ProductPage';
import { catalogAdapter } from '@/lib/catalog-adapter.server';
import { CatalogProvider } from '@/lib/catalog-context';
import { CatalogNotice } from '@/components/ui/CatalogNotice';
import { storefrontClientContext } from '@/lib/storefront';
import type { Route } from './+types/products.$handle';

export async function loader({ context, params }: Route.LoaderArgs) {
  const client = context.get(storefrontClientContext);
  const productResult = await catalogAdapter.getProduct(client, params.handle ?? '');
  const product = productResult.data;
  const relatedResult = product
    ? await catalogAdapter.getRecommendations(client, product.id)
    : { data: [], errors: [] };

  return {
    product,
    products: product ? [product] : [],
    related: relatedResult.data,
    errors: [...productResult.errors, ...relatedResult.errors],
  };
}

export default function Product({ loaderData }: Route.ComponentProps) {
  return (
    <CatalogProvider
      value={{
        products: loaderData.products,
        related: loaderData.related,
        errors: loaderData.errors,
      }}
    >
      <CatalogNotice errors={loaderData.errors} />
      <ProductPage />
    </CatalogProvider>
  );
}
