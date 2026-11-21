import { Minus, Plus, X } from 'lucide-react';
import { Link } from 'react-router';
import { useCart, useCartForm } from '@/lib/cart';
import { formatMoney } from '@/lib/money';
import { cn } from '@/lib/cn';

interface CartMoney {
  amount: string;
  currencyCode: string;
}

interface CartMerchandise {
  id?: string;
  title?: string;
  image?: { url: string; altText?: string | null } | null;
  product?: { handle?: string; title?: string } | null;
  selectedOptions?: Array<{ name: string; value: string }>;
  availableForSale?: boolean | null;
}

export interface CartLineView {
  id: string;
  quantity: number;
  cost: {
    totalAmount: CartMoney;
    amountPerQuantity?: CartMoney;
  };
  merchandise?: CartMerchandise | null;
}

const money = (value: CartMoney) => formatMoney({ amount: Number(value.amount), currencyCode: value.currencyCode });

/** Shared between the cart drawer and /cart page: identical Hydrogen form contract. */
export function CartLineItem({ line, compact = false }: { line: CartLineView; compact?: boolean }) {
  const { formProps, register } = useCartForm();
  const pending = useCart((state) => state.pending.lines.has(line.id));
  const error = useCart((state) => state.errors.lines.get(line.id));
  const merchandise = line.merchandise;
  const handle = merchandise?.product?.handle;
  const title = merchandise?.product?.title ?? merchandise?.title ?? 'Architectural surface';
  const unavailable = merchandise?.availableForSale === false;

  return (
    <div className={cn('flex gap-5', compact ? 'py-7' : 'py-7 border-b border-charcoal/15')}>
      <Link to={handle ? `/products/${handle}` : '/collections'} className={cn('image-frame shrink-0', compact ? 'w-24 h-28' : 'w-24 h-28 md:w-[100px] md:h-[130px]')}>
        {merchandise?.image ? (
          <img src={merchandise.image.url} alt={merchandise.image.altText ?? title} loading="lazy" />
        ) : (
          <span className="grid place-items-center h-full micro text-charcoal/65 p-2 text-center">No image</span>
        )}
      </Link>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-4">
          <div className="min-w-0">
            {handle ? (
              <Link to={`/products/${handle}`} className="display text-2xl leading-tight block">{title}</Link>
            ) : (
              <p className="display text-2xl leading-tight">{title}</p>
            )}
            {merchandise?.selectedOptions && merchandise.selectedOptions.length > 0 && (
              <p className="micro mt-2 text-charcoal/65">
                {merchandise.selectedOptions.map((option) => option.value).join(' / ')}
              </p>
            )}
            {unavailable && (
              <p className="text-xs text-terracotta-ink mt-2" role="status">No longer available</p>
            )}
          </div>
        </div>

        <p className="text-xs text-charcoal/65 mt-2">
          {line.cost.amountPerQuantity ? `${money(line.cost.amountPerQuantity)} / box` : 'Price from Shopify'}
        </p>

        <form {...formProps()} className="flex items-center justify-between gap-4 mt-5">
          <button type="submit" {...register('set')} hidden />
          <input type="hidden" {...register('lineId', { value: line.id })} />
          <div className="inline-flex items-center border border-charcoal/25">
            <button type="submit" {...register('decrease')} aria-label="Decrease quantity" className="w-9 h-9 grid place-items-center hover:bg-limestone">
              <Minus size={13} />
            </button>
            <input
              {...register('quantity', { value: line.quantity, interactive: true })}
              aria-label={`Quantity for ${title}`}
              className={cn('w-10 text-center text-sm tabular-nums bg-transparent outline-none', pending && 'opacity-40')}
            />
            <button type="submit" {...register('increase')} aria-label="Increase quantity" className="w-9 h-9 grid place-items-center hover:bg-limestone">
              <Plus size={13} />
            </button>
          </div>
          <span className={cn('text-sm font-medium tabular-nums', pending && 'opacity-40')}>
            {money(line.cost.totalAmount)}
          </span>
          <button
            type="submit"
            {...register('remove')}
            aria-label={`Remove ${title}`}
            className="text-charcoal/65 hover:text-terracotta-ink"
          >
            <X size={17} strokeWidth={1.3} />
          </button>
        </form>

        {error && error.userErrors.length > 0 && (
          <p className="text-xs text-terracotta-ink mt-3" role="alert">
            {error.userErrors.map((item) => item.message).join(' ')}
          </p>
        )}
      </div>
    </div>
  );
}
