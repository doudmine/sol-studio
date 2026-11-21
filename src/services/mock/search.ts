import { collections } from '@/data/collections';
import { projects } from '@/data/projects';
import { products } from '@/data/products';
import type { ProductFilters, SearchResult, SortKey } from '@/types/commerce';
import type { SearchService } from '../contracts';
import { MockProductService } from './products';

const productService = new MockProductService();

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export class MockSearchService implements SearchService {
  async search(query: string): Promise<SearchResult> {
    const q = normalize(query);
    if (!q) return { products: [], collections: [], projects: [], query };

    const matchedProducts = products.filter((product) => {
      const haystack = [
        product.title,
        product.subtitle,
        product.description,
        product.productType,
        product.metafields.material,
        product.metafields.colorFamily,
        product.metafields.texture,
        ...product.metafields.application,
        ...product.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const matchedCollections = collections.filter((collection) =>
      `${collection.title} ${collection.description}`.toLowerCase().includes(q),
    );

    const matchedProjects = projects.filter((project) =>
      `${project.title} ${project.location} ${project.summary} ${project.type}`
        .toLowerCase()
        .includes(q),
    );

    return { products: matchedProducts, collections: matchedCollections, projects: matchedProjects, query };
  }

  searchProducts(filters: ProductFilters, sort: SortKey = 'featured'): Promise<typeof products> {
    return productService.filter(filters, sort);
  }
}
