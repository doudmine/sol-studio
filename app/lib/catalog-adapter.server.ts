import type { StorefrontClient } from '@shopify/hydrogen';
import type {
  Collection,
  Image,
  MoneyV2,
  Product,
  ProductMetafields,
  ProductVariant,
  Project,
  SearchResult,
} from '@/types/commerce';
import { projects as editorialProjects } from '@/data/projects';
import { productExtension } from './product-extension';
import {
  COLLECTION_QUERY,
  COLLECTIONS_QUERY,
  HOME_QUERY,
  PRODUCT_QUERY,
  RECOMMENDATIONS_QUERY,
  SEARCH_QUERY,
} from './queries/catalog';

/** Raw Storefront API shapes used by the adapter (typed, not `any`). */
interface RawMoney {
  amount: string | number;
  currencyCode: string;
}
interface RawImage {
  id: string;
  url: string;
  altText: string | null;
  width?: number | null;
  height?: number | null;
}
interface RawOption {
  name: string;
  values: string[];
}
interface RawVariant {
  id: string;
  title: string;
  sku: string | null;
  availableForSale: boolean;
  selectedOptions: Array<{ name: string; value: string }>;
  image?: RawImage | null;
  price: RawMoney;
  compareAtPrice?: RawMoney | null;
}
interface RawProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml?: string | null;
  productType: string;
  vendor: string;
  tags: string[];
  availableForSale: boolean;
  featuredImage?: RawImage | null;
  images?: { nodes: RawImage[] } | null;
  priceRange: { minVariantPrice: RawMoney; maxVariantPrice: RawMoney };
  options: RawOption[];
  variants: { nodes: RawVariant[] };
  collections?: { nodes: Array<{ handle: string }> } | null;
}
interface RawCollection {
  id: string;
  handle: string;
  title: string;
  description: string;
  image?: RawImage | null;
  products?: { nodes: Array<{ handle: string }> } | null;
}

export interface CatalogResult<T> {
  data: T;
  errors: string[];
}

const emptyErrors = (error: unknown): string[] => [
  error instanceof Error ? error.message : 'Unknown Storefront API error',
];

function money(value: RawMoney): MoneyV2 {
  return { amount: Number(value.amount), currencyCode: value.currencyCode };
}

function shopifyImage(image: RawImage | null | undefined): Image | null {
  if (!image?.url) return null;
  const join = image.url.includes('?') ? '&' : '?';
  const sizes = [400, 800, 1200, 1800];
  return {
    id: image.id,
    url: `${image.url}${join}width=1200&format=webp`,
    altText: image.altText ?? null,
    width: image.width ?? undefined,
    height: image.height ?? undefined,
    srcSet: sizes.map((width) => `${image.url}${join}width=${width}&format=webp ${width}w`).join(', '),
  };
}

function metafields(): ProductMetafields {
  const extension = productExtension.get({
    productType: '',
    tags: [],
    vendor: '',
    options: [],
  });
  return {
    material: extension.material,
    finish: extension.finish,
    application: extension.usage,
    origin: extension.origin,
    thickness: extension.thickness,
    dimensions: extension.dimensions,
    texture: extension.texture,
    colorFamily: extension.colorFamily,
    surface: extension.surface,
    coveragePerBox: extension.coveragePerBox,
    piecesPerBox: extension.tilesPerBox,
    tilesPerBox: extension.tilesPerBox,
    pricingUnit: extension.pricingUnit,
    technicalDocuments: extension.technicalDocuments,
    tone: extension.tone,
  };
}

function toProduct(raw: RawProduct, index = 0): Product {
  const extension = productExtension.get({
    productType: raw.productType,
    tags: raw.tags,
    vendor: raw.vendor,
    options: raw.options,
  });

  const variants: ProductVariant[] = raw.variants.nodes.map((variant) => ({
    id: variant.id,
    productId: raw.id,
    title: variant.title,
    sku: variant.sku ?? '',
    available: variant.availableForSale,
    price: money(variant.price),
    compareAtPrice: variant.compareAtPrice ? money(variant.compareAtPrice) : null,
    selectedOptions: variant.selectedOptions,
    image: shopifyImage(variant.image),
    metafields: {
      coveragePerBox: extension.coveragePerBox,
      tilesPerBox: extension.tilesPerBox,
      piecesPerBox: extension.tilesPerBox,
    },
  }));

  const images = (raw.images?.nodes ?? [])
    .map(shopifyImage)
    .filter((image): image is Image => Boolean(image));
  const featuredImage = shopifyImage(raw.featuredImage) ?? images[0] ?? null;

  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    subtitle: raw.productType || raw.tags[0] || '',
    description: raw.description,
    productType: raw.productType,
    vendor: raw.vendor,
    tags: raw.tags,
    status: 'ACTIVE',
    priceRange: {
      minVariantPrice: money(raw.priceRange.minVariantPrice),
      maxVariantPrice: money(raw.priceRange.maxVariantPrice),
    },
    images: images.length ? images : featuredImage ? [featuredImage] : [],
    featuredImage,
    variants,
    options: raw.options.map((option) => ({ name: option.name, values: option.values })),
    collections: raw.collections?.nodes.map((node) => node.handle) ?? [],
    metafields: {
      ...metafields(),
      material: extension.material,
      finish: extension.finish,
      application: extension.usage,
      origin: extension.origin,
      thickness: extension.thickness,
      dimensions: extension.dimensions,
      texture: extension.texture,
      colorFamily: extension.colorFamily,
      surface: extension.surface,
      coveragePerBox: extension.coveragePerBox,
      piecesPerBox: extension.tilesPerBox,
      tilesPerBox: extension.tilesPerBox,
      tone: extension.tone,
    },
    availableForSale: raw.availableForSale,
    isFeatured: index < 8,
  };
}

function toCollection(raw: RawCollection, index: number): Collection {
  return {
    id: raw.id,
    handle: raw.handle,
    title: raw.title,
    description: raw.description,
    eyebrow: `${String(index + 1).padStart(2, '0')} / Collection`,
    image: shopifyImage(raw.image),
    products: raw.products?.nodes.map((node) => node.handle) ?? [],
    featured: index < 6,
  };
}

async function query<T>(
  client: StorefrontClient,
  document: Parameters<StorefrontClient['graphql']>[0],
  variables: Record<string, string> = {},
): Promise<CatalogResult<T>> {
  try {
    const result = await client.graphql(document, { variables });
    return {
      data: (result.data ?? {}) as T,
      errors: result.errors?.map((error) => error.message) ?? [],
    };
  } catch (error) {
    return { data: {} as T, errors: emptyErrors(error) };
  }
}

/** The storefront-facing catalog adapter. Loaders call this, never gql directly. */
export const catalogAdapter = {
  async getHome(client: StorefrontClient): Promise<CatalogResult<{ shopName: string; shopId: string; products: Product[]; collections: Collection[] }>> {
    const result = await query<{
      shop?: { id: string; name: string } | null;
      products?: { nodes: RawProduct[] };
      collections?: { nodes: RawCollection[] };
    }>(client, HOME_QUERY);
    return {
      data: {
        shopName: result.data.shop?.name ?? 'SŌL',
        shopId: result.data.shop?.id ?? '0',
        products: result.data.products?.nodes.map(toProduct) ?? [],
        collections: result.data.collections?.nodes.map(toCollection) ?? [],
      },
      errors: result.errors,
    };
  },

  async getCollections(client: StorefrontClient): Promise<CatalogResult<Collection[]>> {
    const result = await query<{ collections?: { nodes: RawCollection[] } }>(client, COLLECTIONS_QUERY);
    return { data: result.data.collections?.nodes.map(toCollection) ?? [], errors: result.errors };
  },

  async getCollection(
    client: StorefrontClient,
    handle: string,
  ): Promise<CatalogResult<{ collection: Collection | null; products: Product[] }>> {
    const result = await query<{ collection?: RawCollection & { products?: { nodes: RawProduct[] } } | null }>(
      client,
      COLLECTION_QUERY,
      { handle },
    );
    const raw = result.data.collection;
    return {
      data: {
        collection: raw ? toCollection(raw, 0) : null,
        products: raw?.products?.nodes.map(toProduct) ?? [],
      },
      errors: result.errors,
    };
  },

  async getProduct(client: StorefrontClient, handle: string): Promise<CatalogResult<Product | null>> {
    const result = await query<{ product?: RawProduct | null }>(client, PRODUCT_QUERY, { handle });
    return { data: result.data.product ? toProduct(result.data.product) : null, errors: result.errors };
  },

  async getRecommendations(client: StorefrontClient, productId: string, limit = 4): Promise<CatalogResult<Product[]>> {
    const result = await query<{ productRecommendations?: RawProduct[] | null }>(
      client,
      RECOMMENDATIONS_QUERY,
      { productId },
    );
    return { data: (result.data.productRecommendations ?? []).slice(0, limit).map(toProduct), errors: result.errors };
  },

  async search(client: StorefrontClient, searchQuery: string, collections: Collection[]): Promise<CatalogResult<SearchResult>> {
    if (!searchQuery.trim()) {
      return { data: { products: [], collections: [], projects: [], query: searchQuery }, errors: [] };
    }
    const result = await query<{ search?: { nodes: RawProduct[] } }>(client, SEARCH_QUERY, { query: searchQuery });
    const needle = searchQuery.toLowerCase();
    return {
      data: {
        products: (result.data.search?.nodes ?? []).map(toProduct),
        collections: collections.filter((collection) =>
          `${collection.title} ${collection.description}`.toLowerCase().includes(needle),
        ),
        projects: editorialProjects.filter((project) =>
          `${project.title} ${project.location} ${project.summary} ${project.type}`.toLowerCase().includes(needle),
        ),
        query: searchQuery,
      },
      errors: result.errors,
    };
  },

  getProjects(): Project[] {
    return editorialProjects;
  },
};
