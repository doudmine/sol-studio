import type { Product } from '@/types/commerce';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  showIndex?: boolean;
}

export function ProductGrid({ products, columns = 3, showIndex = false }: ProductGridProps) {
  const columnClass = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-2 lg:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }[columns];

  return (
    <div className={`grid grid-cols-1 ${columnClass} gap-x-5 md:gap-x-7 gap-y-14 md:gap-y-20`} data-stagger>
      {products.map((product, index) => (
        <ProductCard key={product.handle} product={product} index={showIndex ? index : undefined} priority={index < 3} />
      ))}
    </div>
  );
}
