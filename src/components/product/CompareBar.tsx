import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useCompare } from '@/context/CompareContext';

export function CompareBar() {
  const { items, clear, isVisible, openTable, tableOpen } = useCompare();

  return (
    <AnimatePresence>
      {isVisible && items.length > 0 && !tableOpen && (
        <motion.div
          className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 bg-deep-black text-warm-white border border-warm-white/15 shadow-2xl"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-4 p-3 md:p-4">
            <div className="flex -space-x-3">
              {items.map((item) => (
                <div key={item.handle} className="w-11 h-14 md:w-14 md:h-16 border-2 border-deep-black bg-limestone overflow-hidden shrink-0">
                  {item.featuredImage && <img src={item.featuredImage.url} alt="" className="w-full h-full object-cover" loading="lazy" />}
                </div>
              ))}
              {[0, 1, 2].slice(items.length).map((slot) => (
                <div key={slot} className="w-11 h-14 md:w-14 md:h-16 border-2 border-dashed border-warm-white/25 shrink-0" />
              ))}
            </div>

            <div className="hidden sm:block flex-1 min-w-0">
              <p className="micro text-limestone/55">Compare up to three</p>
              <p className="text-sm truncate">{items.map((item) => item.title).join(' · ')}</p>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button type="button" onClick={clear} aria-label="Clear comparison" className="w-9 h-9 grid place-items-center hover:text-terracotta-ink">
                <X size={17} strokeWidth={1.3} />
              </button>
              <button
                type="button"
                onClick={openTable}
                className="button-solid min-h-[44px] px-4 md:px-6 !text-[0.62rem]"
              >
                Compare <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
