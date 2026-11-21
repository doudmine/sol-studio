import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import { useCollections } from '@/hooks/useCommerce';

const primaryLinks = [
  { label: 'Collections', to: '/collections', index: '01' },
  { label: 'Inspiration', to: '/inspiration', index: '02' },
  { label: 'About', to: '/about', index: '03' },
  { label: 'Contact', to: '/contact', index: '04' },
];

export function NavOverlay() {
  const { navOpen, closeNav } = useUI();
  const { data: collections } = useCollections();

  return (
    <AnimatePresence>
      {navOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-deep-black text-warm-white overflow-y-auto"
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="shell min-h-screen flex flex-col pt-8 md:pt-10 pb-10">
            <div className="flex items-center justify-between">
              <span className="display text-3xl tracking-[0.12em]">SŌL</span>
              <button type="button" onClick={closeNav} className="micro link-line flex items-center gap-3">
                Close <span className="text-xl leading-none">×</span>
              </button>
            </div>

            <div className="flex-1 grid lg:grid-cols-[1.4fr_0.6fr] gap-16 lg:gap-8 mt-20 md:mt-28">
              <nav aria-label="Main navigation">
                {primaryLinks.map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.18 + index * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      to={link.to}
                      onClick={closeNav}
                      className="group flex items-baseline gap-6 border-b border-warm-white/15 py-3 md:py-5"
                    >
                      <span className="micro text-limestone/55 w-8">{link.index}</span>
                      <span className="display text-[clamp(3rem,8vw,7.5rem)] leading-none transition-colors duration-500 group-hover:text-terracotta">
                        {link.label}
                      </span>
                      <ArrowUpRight className="ml-auto opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0" size={26} strokeWidth={1} />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.8 }}
                className="pt-4"
              >
                <p className="micro mb-8 text-limestone/55">Explore collections</p>
                <ul className="space-y-3">
                  {collections.map((collection) => (
                    <li key={collection.handle}>
                      <Link
                        to={`/collections/${collection.handle}`}
                        onClick={closeNav}
                        className="link-line text-[0.95rem] text-limestone/85 hover:text-terracotta transition-colors"
                      >
                        {collection.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            <div className="mt-16 flex flex-wrap justify-between gap-6 border-t border-warm-white/15 pt-6 text-limestone/55">
              <p className="micro">Material is the beginning.</p>
              <p className="micro">Studio 14, Casablanca —MA</p>
              <p className="micro">hello@sol-material.com</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
