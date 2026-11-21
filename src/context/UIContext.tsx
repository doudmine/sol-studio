import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

interface UIContextValue {
  navOpen: boolean;
  cartOpen: boolean;
  toggleNav: () => void;
  closeNav: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [navOpen, setNavOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const toggleNav = useCallback(() => setNavOpen((open) => !open), []);
  const closeNav = useCallback(() => setNavOpen(false), []);
  const openCart = useCallback(() => {
    setNavOpen(false);
    setCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNavOpen(false);
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const locked = navOpen || cartOpen;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen, cartOpen]);

  const value = useMemo(
    () => ({ navOpen, cartOpen, toggleNav, closeNav, openCart, closeCart }),
    [navOpen, cartOpen, toggleNav, closeNav, openCart, closeCart],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const context = useContext(UIContext);
  if (!context) throw new Error('useUI must be used within UIProvider');
  return context;
}
