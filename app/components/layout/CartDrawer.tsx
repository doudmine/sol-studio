import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useUI } from '@/context/UIContext';
import { CartLineItem } from '@/components/commerce/CartLineItem';
import { CartSummary } from '@/components/commerce/CartSummary';

export function CartDrawer() {
  const { cartOpen, closeCart } = useUI();
  const lines = useCart((state) => state.data?.lines?.nodes ?? []);
  const loading = useCart((state) => state.loading);
  const totalQuantity = useCart((state) => state.data?.totalQuantity ?? 0);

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
            id="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[540px] flex-col bg-warm-white"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-charcoal/15 px-6 md:px-9 h-[76px] md:h-[92px] shrink-0">
              <h2 id="cart-drawer-title" className="micro">Your selection — {String(totalQuantity).padStart(2, '0')}</h2>
              <button type="button" onClick={closeCart} aria-label="Close cart" className="link-line">
                <X size={22} strokeWidth={1.2} />
              </button>
            </div>

            {loading ? (
              <div className="flex-1 grid place-items-center" role="status">
                <p className="micro text-charcoal/65">Loading your selection…</p>
              </div>
            ) : lines.length === 0 ? (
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
                  {lines.map((line) => (
                    <CartLineItem key={line.id} line={line} compact />
                  ))}
                </div>
                <CartSummary compact />
                <div className="px-6 md:px-9 pb-5">
                  <Link to="/cart" onClick={closeCart} className="link-line micro inline-block">
                    View full cart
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
