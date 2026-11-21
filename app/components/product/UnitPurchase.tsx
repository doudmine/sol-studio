import { useEffect, useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import type { Product, ProductVariant } from '@/types/commerce';
import { formatMoney } from '@/lib/money';
import { useAddToCart } from '@/hooks/useAddToCart';

interface UnitPurchaseProps {
  product: Product;
  variant: ProductVariant;
  onQuantityChange?: (quantity: number) => void;
}

export function UnitPurchase({ product, variant, onQuantityChange }: UnitPurchaseProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    onQuantityChange?.(quantity);
  }, [quantity, onQuantityChange]);

  const { formProps, register, pending, feedback, messages } = useAddToCart(quantity, variant.available);

  return (
    <div>
      <div className="border border-charcoal/20 p-6 md:p-8">
        <div className="flex justify-between items-baseline mb-6">
          <span className="micro">Price</span>
          <span className="display text-4xl tabular-nums">{formatMoney(variant.price)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-charcoal/15 pt-6">
          <div className="inline-flex items-center border border-charcoal/25" aria-label={`Quantity for ${product.title}`}>
            <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="w-11 h-11 grid place-items-center hover:bg-limestone">
              <Minus size={14} />
            </button>
            <span className="w-12 text-center text-sm tabular-nums">{quantity}</span>
            <button type="button" onClick={() => setQuantity((q) => q + 1)} aria-label="Increase quantity" className="w-11 h-11 grid place-items-center hover:bg-limestone">
              <Plus size={14} />
            </button>
          </div>
          <form {...formProps()} className="flex-1 ml-4">
            <input type="hidden" {...register('merchandiseId', { value: variant.id })} />
            <input type="hidden" {...register('quantity', { value: quantity })} />
            <button
              type="submit"
              {...register('add')}
              disabled={!variant.available || pending}
              data-variant-id={variant.id}
              data-quantity={quantity}
              className="button-solid w-full"
            >
              {pending ? 'Adding…' : 'Add to cart'} <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </div>
      {!variant.available && (
        <p className="text-sm text-terracotta-ink mt-4" role="status">This variant is currently unavailable.</p>
      )}
      {messages.map((message, index) => (
        <p key={index} className="text-sm text-terracotta-ink mt-4" role="alert">{message}</p>
      ))}
      {feedback === 'success' && (
        <p className="micro text-terracotta-ink mt-4" role="status">Added to your selection.</p>
      )}
    </div>
  );
}
