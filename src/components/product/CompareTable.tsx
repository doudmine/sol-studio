import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { Product } from '@/types/commerce';
import { useCompare } from '@/context/CompareContext';
import { formatMoney } from '@/lib/money';
import { pricePerSquareMetre } from '@/lib/calculator';

interface Row {
  label: string;
  value: (item: Product) => string;
}

export function CompareTable() {
  const { items, tableOpen, closeTable, toggle } = useCompare();

  const rows: Row[] = [
    { label: 'Price / m²', value: (item) => (item.metafields.coveragePerBox > 0 ? formatMoney(pricePerSquareMetre(item.priceRange.minVariantPrice, item.metafields.coveragePerBox)) : '—') },
    { label: 'Price / box', value: (item) => (item.metafields.coveragePerBox > 0 ? formatMoney(item.priceRange.minVariantPrice) : '—') },
    { label: 'Dimensions', value: (item) => item.metafields.dimensions },
    { label: 'Material', value: (item) => item.metafields.material },
    { label: 'Finish', value: (item) => item.metafields.finish },
    { label: 'Thickness', value: (item) => item.metafields.thickness },
    { label: 'Application', value: (item) => item.metafields.application.join(', ') },
    { label: 'Coverage / box', value: (item) => (item.metafields.coveragePerBox > 0 ? `${item.metafields.coveragePerBox} m²` : '—') },
    { label: 'Origin', value: (item) => item.metafields.origin },
  ];

  return (
    <AnimatePresence>
      {tableOpen && (
        <motion.div
          className="fixed inset-0 z-[60] bg-warm-white overflow-y-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="shell py-10 md:py-14">
            <div className="flex items-start justify-between gap-6 border-b border-charcoal/20 pb-8">
              <div>
                <p className="micro text-terracotta-ink mb-4">Side by side</p>
                <h2 className="display text-[clamp(3rem,8vw,7rem)] leading-none">Compare materials.</h2>
              </div>
              <button type="button" onClick={closeTable} className="micro link-line flex items-center gap-3 pt-2">
                Close <X size={18} strokeWidth={1.3} />
              </button>
            </div>

            <div className="overflow-x-auto mt-10">
              <table className="w-full min-w-[720px] border-collapse">
                <thead>
                  <tr>
                    <th className="w-40 md:w-56 text-left align-bottom pb-6 pr-4">
                      <span className="micro text-charcoal/65">Specification</span>
                    </th>
                    {items.map((item) => (
                      <th key={item.handle} className="text-left align-bottom pb-6 px-3 w-1/3">
                        <div className="image-frame aspect-[4/3] mb-4">
                          {item.featuredImage && <img src={item.featuredImage.url} alt="" loading="lazy" />}
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <Link to={`/products/${item.handle}`} onClick={closeTable} className="display text-2xl text-left leading-tight link-line">
                            {item.title}
                          </Link>
                          <button type="button" onClick={() => toggle(item.handle)} aria-label={`Remove ${item.title}`} className="text-charcoal/65 hover:text-terracotta-ink">
                            <X size={15} />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label} className="border-t border-charcoal/15">
                      <th scope="row" className="text-left py-5 pr-4 align-top">
                        <span className="micro text-charcoal/65">{row.label}</span>
                      </th>
                      {items.map((item) => (
                        <td key={item.handle} className="py-5 px-3 align-top text-sm text-charcoal/80">
                          {row.value(item)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {items.length < 2 && (
              <p className="mt-10 text-sm text-charcoal/65">Add at least two products to make a meaningful comparison.</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
