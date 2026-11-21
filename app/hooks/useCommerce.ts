import { useCatalog } from '@/lib/catalog-context';
import { filterProducts, sortProducts } from '@/lib/product-filter';
import type { ProductFilters, SearchResult, SortKey } from '@/types/commerce';

/**
 * These hooks read loader-provided catalog data from context. There is no
 * client-side fetch and no dependency on the old mock product services.
 */
export function useProducts() {
  return { data: useCatalog().products, loading: false };
}

export function useProduct(handle: string | undefined) {
  const product = useCatalog().products.find((item) => item.handle === handle) ?? null;
  return { product, data: product, loading: false };
}

export function useFeaturedProducts(limit = 8) {
  return { data: useCatalog().featured.slice(0, limit), loading: false };
}

export function useRelatedProducts(_handle?: string, limit = 4) {
  return { data: useCatalog().related.slice(0, limit), loading: false };
}

export function useFilteredProducts(filters: ProductFilters, sort: SortKey) {
  return { data: sortProducts(filterProducts(useCatalog().products, filters), sort), loading: false };
}

export function useCollections() {
  return { data: useCatalog().collections, loading: false };
}

export function useCollection(handle: string | undefined) {
  const catalog = useCatalog();
  const collection = handle && catalog.collection?.handle === handle ? catalog.collection : null;
  return { collection, data: collection, loading: false };
}

export function useCollectionProducts(_handle?: string) {
  return { data: useCatalog().products, loading: false };
}

export function useProjects() {
  return { data: useCatalog().projects, loading: false };
}

export function useProject(handle: string | undefined) {
  const project = useCatalog().projects.find((item) => item.handle === handle) ?? null;
  return { project, data: project, loading: false };
}

export function useSearch(_query: string) {
  const catalog = useCatalog();
  const fallback: SearchResult = { products: [], collections: [], projects: [], query: _query };
  return { data: catalog.search ?? fallback, loading: false };
}
