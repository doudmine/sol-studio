import { useMemo } from 'react';
import { services } from '@/services';
import { useAsync } from './useAsync';
import type {
  Collection,
  Product,
  ProductFilters,
  Project,
  SearchResult,
  SortKey,
} from '@/types/commerce';

export function useProducts() {
  return useAsync(() => services.products.getAll(), [], [] as Product[]);
}

export function useProduct(handle: string | undefined) {
  const result = useAsync(
    () => (handle ? services.products.getByHandle(handle) : Promise.resolve(null)),
    [handle],
    null as Product | null,
  );
  return { ...result, product: result.data, loading: result.loading };
}

export function useFeaturedProducts(limit = 8) {
  return useAsync(() => services.products.getFeatured(limit), [limit], [] as Product[]);
}

export function useRelatedProducts(handle: string | undefined, limit = 4) {
  return useAsync(
    () => (handle ? services.products.getRelated(handle, limit) : Promise.resolve([])),
    [handle, limit],
    [] as Product[],
  );
}

export function useFilteredProducts(filters: ProductFilters, sort: SortKey) {
  // Stable key prevents a new promise on every render.
  const key = useMemo(() => JSON.stringify({ filters, sort }), [filters, sort]);
  return useAsync(
    () => services.products.filter(filters, sort),
    [key],
    [] as Product[],
  );
}

export function useCollections() {
  return useAsync(() => services.collections.getAll(), [], [] as Collection[]);
}

export function useCollection(handle: string | undefined) {
  const result = useAsync(
    () => (handle ? services.collections.getByHandle(handle) : Promise.resolve(null)),
    [handle],
    null as Collection | null,
  );
  return { ...result, collection: result.data };
}

export function useCollectionProducts(handle: string | undefined) {
  return useAsync(
    () => (handle ? services.collections.getProducts(handle) : Promise.resolve([])),
    [handle],
    [] as Product[],
  );
}

export function useProjects() {
  return useAsync(() => services.content.getProjects(), [], [] as Project[]);
}

export function useProject(handle: string | undefined) {
  const result = useAsync(
    () => (handle ? services.content.getProject(handle) : Promise.resolve(null)),
    [handle],
    null as Project | null,
  );
  return { ...result, project: result.data };
}

export function useSearch(query: string) {
  return useAsync(
    () => services.search.search(query),
    [query],
    { products: [], collections: [], projects: [], query } as SearchResult,
  );
}
