import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router';
import { ArrowRight, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { formatMoney } from '@/lib/money';

export function CartDrawer() {
  const { cart, updateQuantity, removeLine } = useCart();
  const { cartOpen, closeCart } = useUI();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-deep-black/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[540px] flex-col bg-warm-white"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-charcoal/15 px-6 md:px-9 h-[76px] md:h-[92px] shrink-0">
              <h2 className="micro">Your selection — {String(cart.totalQuantity).padStart(2, '0')}</h2>
              <button type="button" onClick={closeCart} aria-label="Close cart" className="link-line">
                <X size={22} strokeWidth={1.2} />
              </button>
            </div>

            {cart.lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <ShoppingBag size={38} strokeWidth={1} className="mb-8 text-concrete" />
                <p className="display text-4xl mb-3">Nothing selected yet.</p>
                <p className="text-sm text-charcoal/65 max-w-xs mb-10">
                  Explore the material world and find the surface that belongs in your space.
                </p>
                <Link to="/collections" onClick={closeCart} className="button-solid">
                  Browse collections
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 md:px-9 divide-y divide-charcoal/12">
                  {cart.lines.map((line) => (
                    <div key={line.id} className="flex gap-5 py-7">
                      <Link to={`/products/${line.productHandle}`} onClick={closeCart} className="image-frame w-24 h-28 shrink-0">
                        {line.image && <img src={line.image.url} alt={line.image.altText ?? line.productTitle} loading="lazy" />}
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-4">
                          <div>
                            <Link to={`/products/${line.productHandle}`} onClick={closeCart} className="display text-2xl leading-tight block">
                              {line.productTitle}
                            </Link>
                            <p className="micro mt-2 text-charcoal/65">{line.variantTitle}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLine(line.id)}
                            aria-label={`Remove ${line.productTitle}`}
                            className="micro text-charcoal/65 hover:text-terracotta-ink h-fit"
                          >
                            Remove
                          </button>
                        </div>
                        <p className="text-xs text-charcoal/65 mt-2">
                          {formatMoney(line.price)} / box · {line.coveragePerBox > 0 ? `${line.coveragePerBox} m² per box` : 'per unit'}
                        </p>
                        <div className="flex items-center justify-between mt-5">
                          <div className="inline-flex items-center border border-charcoal/25">
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.id, line.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="w-9 h-9 grid place-items-center hover:bg-limestone"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-10 text-center text-sm tabular-nums">{line.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(line.id, line.quantity + 1)}
                              aria-label="Increase quantity"
                              className="w-9 h-9 grid place-items-center hover:bg-limestone"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          <span className="text-sm font-medium tabular-nums">{formatMoney(line.subtotal)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-charcoal/15 px-6 md:px-9 py-7 shrink-0">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="micro">Subtotal</span>
                    <span className="display text-3xl tabular-nums">{formatMoney(cart.subtotal)}</span>
                  </div>
                  <p className="text-xs text-charcoal/65 mb-6">Shipping and taxes calculated at checkout.</p>
                  <Link to="/cart" onClick={closeCart} className="button-outline w-full mb-3">
                    View cart
                  </Link>
                  <Link to="/demo/checkout" onClick={closeCart} className="button-solid w-full">
                    Proceed to checkout <ArrowRight size={15} />
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
