import { Link } from 'react-router';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { CartLineItem } from '@/components/commerce/CartLineItem';
import { CartSummary } from '@/components/commerce/CartSummary';
import { PageIntro } from '@/components/ui/PageIntro';

export function CartPage() {
  const lines = useCart((state) => state.data?.lines?.nodes ?? []);
  const loading = useCart((state) => state.loading);
  const totalQuantity = useCart((state) => state.data?.totalQuantity ?? 0);

  return (
    <div>
      <PageIntro
        eyebrow="Cart — Your selection"
        title={<>Your <span className="display-italic text-terracotta-ink">selection.</span></>}
        meta={`${String(totalQuantity).padStart(2, '0')} items`}
      />

      <section className="shell pb-24 md:pb-36">
        {loading ? (
          <div className="border border-charcoal/15 py-24 text-center" role="status">
            <p className="micro text-charcoal/65">Loading your Shopify cart…</p>
          </div>
        ) : lines.length === 0 ? (
          <div className="border border-charcoal/15 py-24 text-center">
            <ShoppingBag size={40} strokeWidth={1} className="mx-auto mb-8 text-concrete" />
            <p className="display text-5xl mb-4">Your selection is empty.</p>
            <p className="text-sm text-charcoal/65 mb-10 max-w-md mx-auto">
              Begin with a material. Every surface in the collection is available as a sample before you commit.
            </p>
            <Link to="/collections" className="button-solid">Explore collections</Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[0.7fr_0.3fr] gap-14 lg:gap-24">
            <div>
              <div className="hidden md:grid grid-cols-[100px_1fr_140px_100px_40px] gap-6 micro text-charcoal/65 border-b border-charcoal/20 pb-4 mb-2">
                <span>Image</span><span>Product</span><span>Quantity</span><span>Line total</span><span />
              </div>
              {lines.map((line) => (
                <CartLineItem key={line.id} line={line} />
              ))}

              <Link to="/collections" className="micro link-line inline-flex items-center gap-2 mt-10 text-charcoal/65">
                <ArrowLeft size={14} /> Continue exploring
              </Link>
            </div>

            <aside className="lg:sticky lg:top-32 h-fit">
              <CartSummary />
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
