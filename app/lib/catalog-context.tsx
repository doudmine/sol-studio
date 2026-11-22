import { createContext, useContext, type ReactNode } from 'react';
import type { Collection, Product, Project, SearchResult } from '@/types/commerce';

export interface CatalogContextValue {
  products: Product[];
  collections: Collection[];
  projects: Project[];
  featured: Product[];
  related: Product[];
  collection: Collection | null;
  search: SearchResult | null;
  errors: string[];
  isMockShop: boolean;
}

const empty: CatalogContextValue = {
  products: [],
  collections: [],
  projects: [],
  featured: [],
  related: [],
  collection: null,
  search: null,
  errors: [],
  isMockShop: true,
};

const CatalogContext = createContext<CatalogContextValue>(empty);

/** Route loaders supply Shopify data; nested providers layer route-specific data. */
export function CatalogProvider({
  value,
  children,
}: {
  value: Partial<CatalogContextValue>;
  children: ReactNode;
}) {
  const parent = useContext(CatalogContext);
  return (
    <CatalogContext.Provider value={{ ...parent, ...value }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog(): CatalogContextValue {
  return useContext(CatalogContext);
}
