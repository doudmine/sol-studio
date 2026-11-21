import type { Cart, Image, MoneyV2, Project } from '@/types/commerce';

/**
 * Cart/content boundaries. Catalog reads now go through CatalogAdapter and
 * route loaders; these contracts remain for the mock cart (Phase 4 replaces
 * CartService with Shopify's cart store) and local editorial content.
 */
export interface AddLineInput {
  variantId: string;
  quantity: number;
  productHandle: string;
  productTitle: string;
  variantTitle: string;
  price: MoneyV2;
  image: Image | null;
  dimensions: string;
  coveragePerBox: number;
}

export interface CartService {
  getCart(): Cart;
  addLine(input: AddLineInput): Cart;
  updateLineQuantity(lineId: string, quantity: number): Cart;
  removeLine(lineId: string): Cart;
  clear(): Cart;
  subscribe(listener: (cart: Cart) => void): () => void;
}

export interface ContentService {
  getProjects(): Promise<Project[]>;
  getProject(handle: string): Promise<Project | null>;
}

export interface Services {
  cart: CartService;
  content: ContentService;
}
