import type { Product, ProductFilters, SortKey } from '@/types/commerce';

export function filterProducts(items: Product[], filters: ProductFilters): Product[] {
  const q = filters.search?.trim().toLowerCase();
  return items.filter((product) => {
    const mf = product.metafields;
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
        ...mf.application,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.collections?.length && !filters.collections.some((c) => product.collections.includes(c))) return false;
    if (filters.materials?.length && !filters.materials.includes(mf.material)) return false;
    if (filters.finishes?.length && !filters.finishes.some((f) => mf.finish.split(' / ').includes(f))) return false;
    if (filters.applications?.length && !filters.applications.some((a) => mf.application.includes(a))) return false;
    if (filters.colors?.length && !filters.colors.includes(mf.colorFamily)) return false;
    if (filters.textures?.length && !filters.textures.includes(mf.texture)) return false;
    if (filters.tones?.length && !filters.tones.includes(mf.tone)) return false;
    if (filters.maxPrice !== undefined && product.priceRange.minVariantPrice.amount > filters.maxPrice) return false;
    return true;
  });
}

export function sortProducts(items: Product[], sort: SortKey): Product[] {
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
