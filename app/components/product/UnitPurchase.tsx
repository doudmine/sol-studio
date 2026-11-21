import { useEffect, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import type { Product, ProductVariant } from '@/types/commerce';
import { formatMoney } from '@/lib/money';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';

interface UnitPurchaseProps {
  product: Product;
  variant: ProductVariant;
  onQuantityChange?: (quantity: number) => void;
}

export function UnitPurchase({ product, variant, onQuantityChange }: UnitPurchaseProps) {
  const [quantity, setQuantity] = useState(1);
  const { addLine } = useCart();
  const { openCart } = useUI();

  useEffect(() => {
    onQuantityChange?.(quantity);
  }, [quantity, onQuantityChange]);

  const onAdd = () => {
    addLine({
      variantId: variant.id,
      quantity,
      productHandle: product.handle,
      productTitle: product.title,
      variantTitle: variant.title,
      price: variant.price,
      image: variant.image ?? product.featuredImage,
      dimensions: product.metafields.dimensions,
      coveragePerBox: variant.metafields?.coveragePerBox ?? product.metafields.coveragePerBox,
    });
    openCart();
  };

  return (
    <div className="border border-charcoal/20 p-6 md:p-8">
      <div className="flex justify-between items-baseline mb-6">
        <span className="micro">Price</span>
        <span className="display text-4xl tabular-nums">{formatMoney(variant.price)}</span>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-charcoal/15 pt-6">
        <div className="inline-flex items-center border border-charcoal/25">
          <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="w-11 h-11 grid place-items-center hover:bg-limestone">
            <Minus size={14} />
          </button>
          <span className="w-12 text-center text-sm tabular-nums">{quantity}</span>
          <button type="button" onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity" className="w-11 h-11 grid place-items-center hover:bg-limestone">
            <Plus size={14} />
          </button>
        </div>
        <button
          type="button"
          onClick={onAdd}
          disabled={!variant.available}
          data-variant-id={variant.id}
          data-quantity={quantity}
          className="button-solid flex-1 ml-4"
        >
          Add to cart <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
