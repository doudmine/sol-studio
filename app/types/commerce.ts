/**
 * SŌL commerce domain types.
 *
 * These interfaces deliberately mirror Shopify Storefront API concepts
 * (MoneyV2, ProductVariant, gid IDs, handles, selectedOptions, metafields).
 * The mock service layer can therefore be replaced by a Storefront API
 * implementation without changing any presentation component.
 */

export interface MoneyV2 {
  amount: number;
  currencyCode: string;
}

export interface Image {
  id: string;
  url: string;
  altText: string | null;
  width?: number;
  height?: number;
  /** Responsive candidates in the same aspect ratio. */
  srcSet?: string;
}

export interface MetafieldReference {
  label: string;
  url: string;
}

/** Product metafields — analogous to Shopify `custom.*` metafields. */
export interface ProductMetafields {
  material: string;
  finish: string;
  application: string[];
  origin: string;
  thickness: string;
  dimensions: string;
  texture: string;
  colorFamily: string;
  surface: string;
  /** Coverage of ONE box in square metres. Drives the quantity calculator. */
  coveragePerBox: number;
  /** Number of pieces contained in one box. */
  piecesPerBox: number;
  /** Architectural label for piecesPerBox when the vendor sells tiles/boards. */
  tilesPerBox?: number;
  /** Pricing model: area-based surfaces vs unit-based sanitary objects. */
  pricingUnit: 'area' | 'unit';
  slabSize?: string;
  technicalDocuments: MetafieldReference[];
  /** Search/filter facet — abstracted from visual traits. */
  tone: 'light' | 'mid' | 'dark';
  waterAbsorption?: string;
  slipResistance?: string;
}

export interface SelectedOption {
  name: string;
  value: string;
}

/**
 * Shopify sells variants, not products. Cart quantity always refers to a
 * variant quantity — in SŌL's case, the number of boxes of a given variant.
 */
export interface ProductVariant {
  id: string;
  productId: string;
  title: string;
  sku: string;
  available: boolean;
  price: MoneyV2;
  compareAtPrice?: MoneyV2 | null;
  selectedOptions: SelectedOption[];
  image?: Image | null;
  /** Variant-level overrides (e.g. a larger slab has different coverage). */
  metafields?: Partial<ProductMetafields>;
}

export interface ProductPriceRange {
  minVariantPrice: MoneyV2;
  maxVariantPrice: MoneyV2;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  description: string;
  productType: string;
  vendor: string;
  tags: string[];
  status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED';
  priceRange: ProductPriceRange;
  images: Image[];
  featuredImage: Image | null;
  variants: ProductVariant[];
  options: Array<{ name: string; values: string[] }>;
  /** Collection handles this product belongs to. */
  collections: string[];
  metafields: ProductMetafields;
  availableForSale: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

export interface CollectionImage extends Image {}

export interface Collection {
  id: string;
  handle: string;
  title: string;
  description: string;
  eyebrow: string;
  image: CollectionImage | null;
  /** Product handles. */
  products: string[];
  featured: boolean;
}

export interface CartLine {
  id: string;
  variantId: string;
  productHandle: string;
  productTitle: string;
  variantTitle: string;
  /** Number of boxes. */
  quantity: number;
  /** Unit price — price of ONE box. */
  price: MoneyV2;
  subtotal: MoneyV2;
  image: Image | null;
  /** Snapshot of surface facts for the cart drawer. */
  dimensions: string;
  coveragePerBox: number;
}

export interface Cart {
  id: string;
  lines: CartLine[];
  subtotal: MoneyV2;
  totalQuantity: number;
  updatedAt: string;
  /** Shopify would supply a hosted checkout URL. Mock returns a local route. */
  checkoutUrl: string;
}

export interface Project {
  id: string;
  handle: string;
  title: string;
  location: string;
  year: string;
  type: string;
  summary: string;
  story: string[];
  coverImage: Image;
  gallery: Image[];
  /** Product handles used in the project. */
  products: string[];
}

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'title-asc' | 'newest';

export interface ProductFilters {
  search?: string;
  collections?: string[];
  materials?: string[];
  finishes?: string[];
  applications?: string[];
  colors?: string[];
  textures?: string[];
  tones?: string[];
  maxPrice?: number;
}

export interface SearchResult {
  products: Product[];
  collections: Collection[];
  projects: Project[];
  query: string;
}
