import { ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useCatalog } from '@/lib/catalog-context';
import { formatMoney } from '@/lib/money';
import { cn } from '@/lib/cn';

const money = (value: { amount: string; currencyCode: string }) =>
  formatMoney({ amount: Number(value.amount), currencyCode: value.currencyCode });

/** Server-provided Shopify totals — no client-side price math. */
export function CartSummary({ compact = false }: { compact?: boolean }) {
  const cost = useCart((state) => state.data?.cost);
  const checkoutUrl = useCart((state) => state.data?.checkoutUrl);
  const pending = useCart((state) => state.pending.cost === true || state.revalidating);
  const networkErrors = useCart((state) => state.errors.network);
  const cartErrors = useCart((state) => state.errors.cart);
  const isMockShop = useCatalog().isMockShop;

  const messages = [
    ...networkErrors.map((entry) => entry.message),
    ...cartErrors.userErrors.map((entry) => entry.message),
  ];

  return (
    <div className={cn(compact ? 'border-t border-charcoal/15 px-6 md:px-9 py-7 shrink-0' : 'border border-charcoal/20 p-7 md:p-9')}>
      {messages.length > 0 && (
        <div className="mb-5 border-l-2 border-terracotta pl-4" role="alert">
          {messages.map((message, index) => (
            <p key={index} className="text-xs text-terracotta-ink">{message}</p>
          ))}
        </div>
      )}

      <div className="flex justify-between items-baseline mb-2">
        <span className="micro">Subtotal</span>
        <span className={cn('display text-3xl tabular-nums', pending && 'opacity-40')}>
          {cost?.subtotalAmount ? money(cost.subtotalAmount) : '—'}
        </span>
      </div>
      {cost?.totalAmount && cost.totalAmount.amount !== cost.subtotalAmount?.amount && (
        <div className="flex justify-between items-baseline mb-2">
          <span className="micro text-charcoal/65">Total</span>
          <span className={cn('text-sm tabular-nums', pending && 'opacity-40')}>{money(cost.totalAmount)}</span>
        </div>
      )}
      <p className="text-xs text-charcoal/65 mb-6">
        Shipping and taxes are calculated by Shopify at checkout.
      </p>

      {checkoutUrl ? (
        <a href={checkoutUrl} className="button-solid w-full" rel="noopener noreferrer">
          Proceed to checkout <ArrowRight size={15} />
        </a>
      ) : (
        <p className="micro text-terracotta-ink" role="status">Checkout is currently unavailable.</p>
      )}
      <p className="micro text-charcoal/65 mt-4 text-center leading-relaxed">
        {isMockShop
          ? 'Demo storefront — mock.shop checkout does not process real payments or create real orders.'
          : 'Checkout is hosted by Shopify. This prototype does not collect payment details.'}
      </p>
    </div>
  );
}
