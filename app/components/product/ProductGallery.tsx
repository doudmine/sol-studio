import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/types/commerce';
import { cn } from '@/lib/cn';

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const images = product.images.length ? product.images : product.featuredImage ? [product.featuredImage] : [];
  const current = images[active];

  const go = (direction: number) => {
    setActive((index) => (index + direction + images.length) % images.length);
  };

  return (
    <div className="lg:sticky lg:top-[120px]">
      <div className="image-frame aspect-[4/5] md:aspect-[5/6] lg:aspect-[4/5] bg-limestone">
        <AnimatePresence mode="wait">
          {!current && (
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              <p className="micro text-charcoal/65">Image not available for this Shopify product.</p>
            </div>
          )}
          {current && (
            <motion.img
              key={current.id}
              src={current.url}
              srcSet={current.srcSet}
              sizes="(max-width: 1024px) 100vw, 58vw"
              alt={current.altText ?? product.title}
              className="w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center bg-warm-white/85 hover:bg-warm-white transition-colors"
            >
              <ChevronLeft size={18} strokeWidth={1.3} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 grid place-items-center bg-warm-white/85 hover:bg-warm-white transition-colors"
            >
              <ChevronRight size={18} strokeWidth={1.3} />
            </button>
            <span className="absolute bottom-5 right-5 micro bg-deep-black/70 text-warm-white px-3 py-2 tabular-nums">
              {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-3 mt-3 overflow-x-auto no-scrollbar" role="tablist" aria-label="Product images">
          {images.map((image, index) => (
            <button
              key={image.id}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-label={`View image ${index + 1}`}
              onClick={() => setActive(index)}
              className={cn(
                'image-frame w-20 h-24 md:w-24 md:h-28 shrink-0 border-2 transition-colors',
                active === index ? 'border-terracotta' : 'border-transparent hover:border-charcoal/30',
              )}
            >
              <img src={image.url} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
