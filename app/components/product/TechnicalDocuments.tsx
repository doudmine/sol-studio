import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, X } from 'lucide-react';
import type { Product } from '@/types/commerce';

export function TechnicalDocuments({ product, coverage }: { product: Product; coverage: number }) {
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const active = product.metafields.technicalDocuments.find((document) => document.label === openLabel);

  return (
    <>
      <div className="border-t border-charcoal/20 pt-8">
        <p className="micro mb-5">Technical documentation</p>
        {product.metafields.technicalDocuments.length === 0 && (
          <p className="text-xs text-charcoal/65 mb-4">
            Documentation is not available for this catalog item. Connect Shopify metafields to attach files.
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          {product.metafields.technicalDocuments.map((document) => (
            <button
              key={document.label}
              type="button"
              onClick={() => setOpenLabel(document.label)}
              className="inline-flex items-center gap-2 border border-charcoal/20 px-4 py-3 text-xs hover:border-charcoal transition-colors"
            >
              <FileText size={14} strokeWidth={1.3} />
              {document.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-center p-4 bg-deep-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenLabel(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={active.label}
              className="w-full max-w-xl bg-warm-white p-8 md:p-12"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-6 mb-8">
                <div>
                  <p className="micro text-terracotta-ink mb-3">Document preview</p>
                  <h3 className="display text-4xl">{active.label}</h3>
                  <p className="text-sm text-charcoal/65 mt-2">{product.title}</p>
                </div>
                <button type="button" onClick={() => setOpenLabel(null)} aria-label="Close document" className="link-line"><X size={20} /></button>
              </div>
              <dl className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm border-t border-charcoal/15 pt-7">
                {[
                  ['Product type', product.productType],
                  ['Material', product.metafields.material],
                  ['Finish', product.metafields.finish],
                  ['Dimensions', product.metafields.dimensions],
                  ['Thickness', product.metafields.thickness],
                  ['Origin', product.metafields.origin],
                  ['Coverage per box', `${coverage} m²`],
                  ['Slip resistance', product.metafields.slipResistance ?? '—'],
                  ['Water absorption', product.metafields.waterAbsorption ?? '—'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="micro text-charcoal/65 mb-1">{label}</dt>
                    <dd className="text-charcoal/85">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-charcoal/65 mt-9 border-t border-charcoal/15 pt-5">
                Prototype note: this is a generated preview. No PDF is downloaded and no document is served.
              </p>
              <button type="button" onClick={() => setOpenLabel(null)} className="button-outline w-full mt-6">
                <Download size={14} /> Close preview
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
