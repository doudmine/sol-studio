import { collections, collectionsByHandle } from '@/data/collections';
import { productsByHandle } from '@/data/products';
import type { Collection, Product } from '@/types/commerce';
import type { CollectionService } from '../contracts';

const delay = <T>(value: T): Promise<T> => Promise.resolve(value);

export class MockCollectionService implements CollectionService {
  getAll(): Promise<Collection[]> {
    return delay(collections);
  }

  getByHandle(handle: string): Promise<Collection | null> {
    return delay(collectionsByHandle.get(handle) ?? null);
  }

  getProducts(handle: string): Promise<Product[]> {
    const collection = collectionsByHandle.get(handle);
    if (!collection) return delay([]);
    return delay(
      collection.products
        .map((productHandle) => productsByHandle.get(productHandle))
        .filter((product): product is Product => Boolean(product)),
    );
  }
}
