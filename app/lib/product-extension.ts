import type { MetafieldReference } from '@/types/commerce';

/**
 * Extension seam for architectural data that the Storefront API does not
 * supply for the current mock.shop catalog.
 *
 * Values derived from real Shopify fields (productType, options, tags) are
 * used where possible. Packaging data (coverage/tiles per box) is NOT invented
 * as fact: it is an explicitly labelled demonstration default. A future
 * MetafieldExtensionProvider can read product/variant metafields without any
 * storefront component changing.
 */
export interface ProductExtension {
  material: string;
  finish: string;
  dimensions: string;
  thickness: string;
  usage: string[];
  origin: string;
  texture: string;
  colorFamily: string;
  tone: 'light' | 'mid' | 'dark';
  surface: string;
  coveragePerBox: number;
  tilesPerBox: number;
  pricingUnit: 'area' | 'unit';
  technicalDocuments: MetafieldReference[];
  demonstrationFields: string[];
}

export interface ShopifyProductLike {
  productType: string;
  tags: string[];
  vendor: string;
  options: Array<{ name: string; values: string[] }>;
}

export interface ProductExtensionProvider {
  get(product: ShopifyProductLike): ProductExtension;
}

const option = (product: ShopifyProductLike, pattern: RegExp): string[] =>
  product.options.find((item) => pattern.test(item.name))?.values ?? [];

export class DemonstrationExtensionProvider implements ProductExtensionProvider {
  get(product: ShopifyProductLike): ProductExtension {
    const colours = option(product, /finish|colour|color/i);
    const sizes = option(product, /size|dimension/i);
    const thickness = option(product, /thick/i);
    const colour = colours[0] ?? '';

    return {
      material: product.productType || 'Architectural surface',
      finish: colours.join(' / '),
      dimensions: sizes.join(' / '),
      thickness: thickness.join(' / '),
      usage: product.tags,
      origin: '',
      texture: colour ? `${colour.toLowerCase()} tone` : '',
      colorFamily: colour,
      tone: /black|charcoal|graphite/i.test(colour)
        ? 'dark'
        : /ivory|white|sand|beige|cream/i.test(colour)
          ? 'light'
          : 'mid',
      surface: product.productType,
      // Demonstration defaults — never presented as supplier facts.
      coveragePerBox: 1.44,
      tilesPerBox: 1,
      pricingUnit: 'area',
      technicalDocuments: [],
      demonstrationFields: ['coveragePerBox', 'tilesPerBox', 'origin', 'technicalDocuments'],
    };
  }
}

export const productExtension: ProductExtensionProvider = new DemonstrationExtensionProvider();
