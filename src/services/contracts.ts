import type {
  Cart,
  Collection,
  Product,
  ProductFilters,
  Project,
  SearchResult,
  SortKey,
} from '@/types/commerce';

/**
 * Commerce service contracts.
 *
 * These are the boundaries a future Shopify Storefront API implementation
 * must satisfy. Presentation components never import mock data directly.
 */

export interface ProductService {
  getAll(): Promise<Product[]>;
  getByHandle(handle: string): Promise<Product | null>;
  getByHandles(handles: string[]): Promise<Product[]>;
  getFeatured(limit?: number): Promise<Product[]>;
  getRelated(handle: string, limit?: number): Promise<Product[]>;
  filter(filters: ProductFilters, sort?: SortKey): Promise<Product[]>;
}

export interface CollectionService {
  getAll(): Promise<Collection[]>;
  getByHandle(handle: string): Promise<Collection | null>;
  getProducts(handle: string): Promise<Product[]>;
}

export interface AddLineInput {
  variantId: string;
  quantity: number;
  productHandle: string;
}

export interface CartService {
  getCart(): Cart;
  addLine(input: AddLineInput): Cart;
  updateLineQuantity(lineId: string, quantity: number): Cart;
  removeLine(lineId: string): Cart;
  clear(): Cart;
  subscribe(listener: (cart: Cart) => void): () => void;
}

export interface SearchService {
  search(query: string): Promise<SearchResult>;
  searchProducts(filters: ProductFilters, sort?: SortKey): Promise<Product[]>;
}

/** Editorial content (projects) — kept behind the same service boundary. */
export interface ContentService {
  getProjects(): Promise<Project[]>;
  getProject(handle: string): Promise<Project | null>;
}

export interface Services {
  products: ProductService;
  collections: CollectionService;
  cart: CartService;
  search: SearchService;
  content: ContentService;
}
