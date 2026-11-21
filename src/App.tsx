import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext';
import { CompareProvider } from '@/context/CompareContext';
import { UIProvider, useUI } from '@/context/UIContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { NavOverlay } from '@/components/layout/NavOverlay';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { CompareBar } from '@/components/product/CompareBar';
import { CompareTable } from '@/components/product/CompareTable';
import { AppRoutes } from '@/router/AppRoutes';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function ScrollManager() {
  const { pathname } = useLocation();
  const { closeNav } = useUI();

  useEffect(() => {
    closeNav();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, closeNav]);

  return null;
}

function Shell() {
  const location = useLocation();
  const reduced = useReducedMotion();

  return (
    <>
      <ScrollManager />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-deep-black focus:text-warm-white focus:px-5 focus:py-3 focus:micro"
      >
        Skip to content
      </a>
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main-content"
          key={location.pathname}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <AppRoutes />
        </motion.main>
      </AnimatePresence>
      <Footer />
      <NavOverlay />
      <CartDrawer />
      <CompareBar />
      <CompareTable />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <CartProvider>
          <CompareProvider>
            <UIProvider>
              <Shell />
            </UIProvider>
          </CompareProvider>
        </CartProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
