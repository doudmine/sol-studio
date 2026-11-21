import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Info, Lock } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatMoney } from '@/lib/money';

export function CheckoutPage() {
  const { cart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ email: '', name: '', address: '', city: '', postcode: '', country: '' });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="shell pt-40 md:pt-48 pb-24 md:pb-36 min-h-screen">
      <div className="flex items-center gap-3 mb-8">
        <Link to="/cart" className="micro link-line inline-flex items-center gap-2 text-charcoal/65"><ArrowLeft size={14} /> Back to cart</Link>
      </div>

      <div className="grid lg:grid-cols-[0.62fr_0.38fr] gap-14 lg:gap-24">
        <div>
          <p className="micro text-terracotta-ink mb-6">Checkout — Demonstration</p>
          <h1 className="display text-[clamp(3rem,7vw,7rem)] leading-[0.9] mb-8">
            A simulated <span className="display-italic text-terracotta-ink">checkout.</span>
          </h1>
          <div className="flex gap-4 bg-limestone/60 border-l-2 border-terracotta p-5 mb-12">
            <Info size={17} strokeWidth={1.3} className="shrink-0 mt-0.5 text-terracotta-ink" />
            <p className="text-xs leading-relaxed text-charcoal/65">
              This screen exists to demonstrate the flow only. No payment information is collected, no order is
              placed, and nothing you enter is stored or transmitted. Do not enter real card details — there are no
              payment fields here.
            </p>
          </div>

          {submitted ? (
            <div className="border border-terracotta/50 p-8 md:p-12" role="status">
              <p className="micro text-terracotta-ink mb-4">Demonstration complete</p>
              <p className="display text-4xl mb-5">No order was placed.</p>
              <p className="text-sm text-charcoal/65 leading-relaxed max-w-lg mb-8">
                In a live SŌL store this step would hand off to Shopify's hosted checkout. Your cart remains intact so
                you can keep exploring. Nothing was sent anywhere.
              </p>
              <Link to="/collections" className="button-outline">Continue exploring</Link>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-12">
              <fieldset>
                <legend className="micro mb-7 border-b border-charcoal/20 w-full pb-4">01 — Contact</legend>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                  <div className="sm:col-span-2">
                    <label htmlFor="co-email" className="micro block text-charcoal/65 mb-2">Email address</label>
                    <input id="co-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field" placeholder="you@studio.com" />
                  </div>
                </div>
              </fieldset>

              <fieldset>
                <legend className="micro mb-7 border-b border-charcoal/20 w-full pb-4">02 — Delivery details</legend>
                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
                  {([
                    ['name', 'Full name', 'Your name'],
                    ['address', 'Street address', 'Street and number'],
                    ['city', 'City', 'City'],
                    ['postcode', 'Postal code', 'Postal code'],
                    ['country', 'Country', 'Country'],
                  ] as const).map(([key, label, placeholder]) => (
                    <div key={key} className={key === 'name' || key === 'address' ? 'sm:col-span-2' : ''}>
                      <label htmlFor={`co-${key}`} className="micro block text-charcoal/65 mb-2">{label}</label>
                      <input id={`co-${key}`} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="field" placeholder={placeholder} />
                    </div>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="micro mb-7 border-b border-charcoal/20 w-full pb-4">03 — Payment</legend>
                <div className="border border-charcoal/15 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <Lock size={16} strokeWidth={1.3} className="text-terracotta-ink" />
                    <p className="micro">Handled externally</p>
                  </div>
                  <p className="text-sm text-charcoal/65 leading-relaxed">
                    In production, Shopify Hosted Checkout would collect payment on its own secure domain. This
                    prototype intentionally has no payment fields.
                  </p>
                </div>
              </fieldset>

              <button type="submit" className="button-solid w-full" disabled={cart.lines.length === 0}>
                Continue — demonstration only
              </button>
            </form>
          )}
        </div>

        <aside className="lg:sticky lg:top-32 h-fit border border-charcoal/20 p-7 md:p-9">
          <p className="micro mb-7">Order summary — {cart.totalQuantity} boxes</p>
          {cart.lines.length === 0 ? (
            <p className="text-sm text-charcoal/65">Your cart is empty.</p>
          ) : (
            <ul className="space-y-5 mb-7">
              {cart.lines.map((line) => (
                <li key={line.id} className="flex justify-between gap-4 text-sm">
                  <span className="text-charcoal/65">{line.productTitle} <span className="text-charcoal/65">× {line.quantity}</span></span>
                  <span className="tabular-nums shrink-0">{formatMoney(line.subtotal)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex justify-between items-baseline border-t border-charcoal/20 pt-6">
            <span className="micro">Subtotal</span>
            <span className="display text-4xl tabular-nums">{formatMoney(cart.subtotal)}</span>
          </div>
          <p className="text-xs text-charcoal/65 mt-6 leading-relaxed">Shipping and taxes would be calculated at this stage in a live store.</p>
        </aside>
      </div>
    </div>
  );
}
