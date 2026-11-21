import { products, productsByHandle } from '@/data/products';
import type { ProductFilters, Product, SortKey } from '@/types/commerce';
import type { ProductService } from '../contracts';

const delay = <T>(value: T): Promise<T> => Promise.resolve(value);

function matchesFilters(product: Product, filters: ProductFilters): boolean {
  const mf = product.metafields;
  const q = filters.search?.trim().toLowerCase();

  if (q) {
    const haystack = [
      product.title,
      product.subtitle,
      product.description,
      product.productType,
      mf.material,
      mf.finish,
      mf.colorFamily,
      mf.texture,
      mf.application.join(' '),
      ...product.tags,
    ]
      .join(' ')
      .toLowerCase();
    if (!haystack.includes(q)) return false;
  }

  if (filters.collections?.length && !filters.collections.some((c) => product.collections.includes(c))) return false;
  if (filters.materials?.length && !filters.materials.includes(mf.material)) return false;
  if (filters.finishes?.length && !filters.finishes.some((f) => product.variants.some((v) => v.selectedOptions.some((o) => o.value === f)))) return false;
  if (filters.applications?.length && !filters.applications.some((a) => mf.application.includes(a))) return false;
  if (filters.colors?.length && !filters.colors.includes(mf.colorFamily)) return false;
  if (filters.textures?.length && !filters.textures.includes(mf.texture)) return false;
  if (filters.tones?.length && !filters.tones.includes(mf.tone)) return false;
  if (filters.maxPrice !== undefined && product.priceRange.minVariantPrice.amount > filters.maxPrice) return false;

  return true;
}

function sortProducts(items: Product[], sort: SortKey): Product[] {
  const copy = [...items];
  switch (sort) {
    case 'price-asc':
      return copy.sort((a, b) => a.priceRange.minVariantPrice.amount - b.priceRange.minVariantPrice.amount);
    case 'price-desc':
      return copy.sort((a, b) => b.priceRange.minVariantPrice.amount - a.priceRange.minVariantPrice.amount);
    case 'title-asc':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'newest':
      return copy.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    case 'featured':
    default:
      return copy.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
  }
}

export class MockProductService implements ProductService {
  getAll(): Promise<Product[]> {
    return delay(products);
  }

  getByHandle(handle: string): Promise<Product | null> {
    return delay(productsByHandle.get(handle) ?? null);
  }

  getByHandles(handles: string[]): Promise<Product[]> {
    return delay(handles.map((h) => productsByHandle.get(h)).filter((p): p is Product => Boolean(p)));
  }

  getFeatured(limit = 8): Promise<Product[]> {
    const featured = products.filter((product) => product.isFeatured);
    return delay(sortProducts(featured, 'featured').slice(0, limit));
  }

  getRelated(handle: string, limit = 4): Promise<Product[]> {
    const source = productsByHandle.get(handle);
    if (!source) return delay([]);
    const scored = products
      .filter((product) => product.handle !== handle)
      .map((product) => {
        let score = product.collections.filter((c) => source.collections.includes(c)).length * 3;
        if (product.metafields.material === source.metafields.material) score += 2;
        if (product.metafields.tone === source.metafields.tone) score += 1;
        return { product, score };
      })
      .sort((a, b) => b.score - a.score);
    return delay(scored.slice(0, limit).map((entry) => entry.product));
  }

  filter(filters: ProductFilters, sort: SortKey = 'featured'): Promise<Product[]> {
    return delay(sortProducts(products.filter((product) => matchesFilters(product, filters)), sort));
  }
}
