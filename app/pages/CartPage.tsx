import { Link } from 'react-router';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatMoney } from '@/lib/money';
import { PageIntro } from '@/components/ui/PageIntro';

export function CartPage() {
  const { cart, updateQuantity, removeLine } = useCart();

  return (
    <div>
      <PageIntro
        eyebrow="Cart — Your selection"
        title={<>Your <span className="display-italic text-terracotta-ink">selection.</span></>}
        meta={`${String(cart.totalQuantity).padStart(2, '0')} boxes`}
      />

      <section className="shell pb-24 md:pb-36">
        {cart.lines.length === 0 ? (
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
                <span>Image</span><span>Product</span><span>Quantity</span><span>Subtotal</span><span />
              </div>
              {cart.lines.map((line) => (
                <div key={line.id} className="grid grid-cols-[80px_1fr] md:grid-cols-[100px_1fr_140px_100px_40px] gap-4 md:gap-6 items-start py-7 border-b border-charcoal/15">
                  <Link to={`/products/${line.productHandle}`} className="image-frame aspect-[3/4]">
                    {line.image && <img src={line.image.url} alt={line.image.altText ?? line.productTitle} loading="lazy" />}
                  </Link>
                  <div>
                    <Link to={`/products/${line.productHandle}`} className="display text-2xl md:text-3xl leading-tight link-line">{line.productTitle}</Link>
                    <p className="micro text-charcoal/65 mt-2">{line.variantTitle}</p>
                    <p className="text-xs text-charcoal/65 mt-2">{line.dimensions}</p>
                    <p className="text-xs text-charcoal/65 mt-1">
                      {formatMoney(line.price)} per box {line.coveragePerBox > 0 && `· ${line.coveragePerBox} m² coverage`}
                    </p>
                    <button type="button" onClick={() => removeLine(line.id)} className="micro link-line text-charcoal/65 mt-5 inline-flex items-center gap-2 md:hidden">
                      <X size={13} /> Remove
                    </button>
                  </div>
                  <div className="col-start-2 md:col-start-auto">
                    <div className="inline-flex items-center border border-charcoal/25">
                      <button type="button" onClick={() => updateQuantity(line.id, line.quantity - 1)} aria-label="Decrease quantity" className="w-10 h-10 grid place-items-center hover:bg-limestone"><Minus size={13} /></button>
                      <span className="w-10 text-center text-sm tabular-nums">{line.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(line.id, line.quantity + 1)} aria-label="Increase quantity" className="w-10 h-10 grid place-items-center hover:bg-limestone"><Plus size={13} /></button>
                    </div>
                  </div>
                  <p className="col-start-2 md:col-start-auto text-base tabular-nums md:pt-3">{formatMoney(line.subtotal)}</p>
                  <button type="button" onClick={() => removeLine(line.id)} aria-label={`Remove ${line.productTitle}`} className="hidden md:block text-charcoal/65 hover:text-terracotta-ink pt-3">
                    <X size={17} strokeWidth={1.3} />
                  </button>
                </div>
              ))}

              <Link to="/collections" className="micro link-line inline-flex items-center gap-2 mt-10 text-charcoal/65">
                <ArrowLeft size={14} /> Continue exploring
              </Link>
            </div>

            <aside className="lg:sticky lg:top-32 h-fit border border-charcoal/20 p-7 md:p-9">
              <h2 className="micro mb-8">Order summary</h2>
              <div className="flex justify-between items-baseline border-b border-charcoal/15 pb-6 mb-6">
                <span className="text-sm text-charcoal/65">Subtotal</span>
                <span className="display text-4xl tabular-nums">{formatMoney(cart.subtotal)}</span>
              </div>
              <p className="text-xs leading-relaxed text-charcoal/65 mb-8">
                Shipping and taxes are calculated in the next step. This is a prototype — no payment is taken.
              </p>
              <Link to="/demo/checkout" className="button-solid w-full">
                Proceed to checkout <ArrowRight size={15} />
              </Link>
              <p className="micro text-center text-charcoal/65 mt-6">Secure demo checkout</p>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
