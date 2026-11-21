import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';
import { cn } from '@/lib/cn';

export function Header() {
  const { cartOpen, openCart, toggleNav, navOpen } = useUI();
  const { cart } = useCart();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-500 ease-editorial',
        solid
          ? 'bg-warm-white/95 backdrop-blur-md border-b border-charcoal/10 text-charcoal'
          : 'bg-transparent text-warm-white',
        cartOpen && 'pointer-events-none',
      )}
    >
      <div className="shell flex h-[76px] md:h-[92px] items-center justify-between">
        <button
          type="button"
          onClick={toggleNav}
          aria-expanded={navOpen}
          aria-label="Open navigation menu"
          className="group flex items-center gap-3"
        >
          <Menu size={21} strokeWidth={1.3} className="transition-transform duration-500 group-hover:rotate-90" />
          <span className="micro hidden sm:block">Menu</span>
        </button>

        <Link to="/" className="absolute left-1/2 -translate-x-1/2 display text-[2rem] md:text-[2.6rem] tracking-[0.12em] leading-none">
          SŌL
        </Link>

        <div className="flex items-center gap-5 md:gap-7">
          <Link to="/search" aria-label="Search products" className="link-line">
            <Search size={20} strokeWidth={1.3} />
          </Link>
          <button type="button" onClick={openCart} aria-label={`Open cart, ${cart.totalQuantity} items`} className="group flex items-center gap-2">
            <ShoppingBag size={20} strokeWidth={1.3} />
            <span className="micro">{String(cart.totalQuantity).padStart(2, '0')}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
