import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Calculator, Info } from 'lucide-react';
import type { Product, ProductVariant } from '@/types/commerce';
import { calculateQuantity } from '@/lib/calculator';
import { formatMoney } from '@/lib/money';
import { useAddToCart } from '@/hooks/useAddToCart';

interface QuantityCalculatorProps {
  product: Product;
  variant: ProductVariant;
  onQuantityChange?: (quantity: number) => void;
  coverageIsDemo?: boolean;
}

export function QuantityCalculator({ product, variant, onQuantityChange, coverageIsDemo = false }: QuantityCalculatorProps) {
  const [area, setArea] = useState('');
  const [waste, setWaste] = useState('10');
  // All numbers come from the selected variant / product data — none hardcoded.
  const coverage = variant.metafields?.coveragePerBox ?? product.metafields.coveragePerBox;
  const result = useMemo(
    () =>
      calculateQuantity({
        area: Number(area),
        wastePercent: Number(waste),
        coveragePerBox: coverage,
        boxPrice: variant.price,
      }),
    [area, waste, coverage, variant.price],
  );

  useEffect(() => {
    onQuantityChange?.(result.boxes);
  }, [result.boxes, onQuantityChange]);

  const canAdd = result.valid && result.boxes > 0 && variant.available;
  const { formProps, register, pending, feedback, messages } = useAddToCart(result.boxes, canAdd);

  return (
    <section className="border border-charcoal/20" aria-labelledby="calculator-heading">
      <div className="flex items-center gap-3 border-b border-charcoal/15 px-6 md:px-8 py-5">
        <Calculator size={18} strokeWidth={1.3} className="text-terracotta-ink" />
        <h2 id="calculator-heading" className="micro">Area & quantity calculator</h2>
      </div>

      <div className="p-6 md:p-8">
        <p className="text-sm text-charcoal/65 leading-relaxed mb-8 max-w-xl">
          Enter the area you need to cover. We add your chosen waste allowance, then round up to the next
          complete box — because boxes, not square metres, are what we ship.
        </p>

        <div className="grid sm:grid-cols-2 gap-8 mb-9">
          <div>
            <label htmlFor="calc-area" className="micro block mb-2 text-charcoal/65">Required area (m²)</label>
            <input
              id="calc-area"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              value={area}
              onChange={(event) => setArea(event.target.value)}
              placeholder="0.0"
              className="field text-2xl tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="calc-waste" className="micro block mb-2 text-charcoal/65">Waste allowance (%)</label>
            <input
              id="calc-waste"
              type="number"
              inputMode="numeric"
              min="0"
              max="100"
              step="1"
              value={waste}
              onChange={(event) => setWaste(event.target.value)}
              className="field text-2xl tabular-nums"
            />
          </div>
        </div>

        <dl className="border-t border-charcoal/15">
          <div className="flex justify-between gap-4 py-3 border-b border-charcoal/10">
            <dt className="text-sm text-charcoal/65">Required area</dt>
            <dd className="text-sm tabular-nums">{result.requestedArea.toFixed(2)} m²</dd>
          </div>
          <div className="flex justify-between gap-4 py-3 border-b border-charcoal/10">
            <dt className="text-sm text-charcoal/65">Waste allowance ({Number(waste) || 0}%)</dt>
            <dd className="text-sm tabular-nums">+ {result.wasteArea.toFixed(2)} m²</dd>
          </div>
          <div className="flex justify-between gap-4 py-3 border-b border-charcoal/10">
            <dt className="text-sm font-medium">Total area required</dt>
            <dd className="text-sm font-medium tabular-nums">{result.totalArea.toFixed(2)} m²</dd>
          </div>
          <div className="flex justify-between gap-4 py-3 border-b border-charcoal/10">
            <dt className="text-sm text-charcoal/65">Coverage per box</dt>
            <dd className="text-sm tabular-nums">{coverage} m² · {product.metafields.piecesPerBox} pcs</dd>
          </div>
          <div className="flex justify-between gap-4 py-5 border-b border-charcoal/10">
            <dt className="micro self-center">Boxes required</dt>
            <dd className="display text-5xl md:text-6xl tabular-nums leading-none">{result.boxes}</dd>
          </div>
          <div className="flex justify-between items-baseline gap-4 py-5">
            <dt className="micro">Total price</dt>
            <dd className="display text-4xl md:text-5xl tabular-nums leading-none">{formatMoney(result.totalPrice)}</dd>
          </div>
        </dl>

        <div className="flex gap-3 bg-limestone/60 p-4 mt-2">
          <Info size={16} strokeWidth={1.3} className="shrink-0 mt-0.5 text-terracotta-ink" />
          <p className="text-xs leading-relaxed text-charcoal/65">
            Calculation: ({result.requestedArea.toFixed(2)} m² + {result.wasteArea.toFixed(2)} m²) ÷ {coverage} m² per box
            = {(coverage > 0 ? result.totalArea / coverage : 0).toFixed(2)} boxes, rounded up to <strong>{result.boxes}</strong>.
            That covers {result.coverageProvided.toFixed(2)} m² — {result.surplusArea.toFixed(2)} m² more than required.
          </p>
        </div>
        {coverageIsDemo && (
          <p className="text-[0.68rem] text-terracotta-ink mt-3">
            Coverage and tiles per box are clearly labelled demonstration values; connect Shopify metafields to use supplier data.
          </p>
        )}

        {result.error && <p className="text-sm text-terracotta-ink mt-4" role="status">{result.error}</p>}
        {!variant.available && (
          <p className="text-sm text-terracotta-ink mt-4" role="status">This variant is currently unavailable.</p>
        )}
        {messages.map((message, index) => (
          <p key={index} className="text-sm text-terracotta-ink mt-4" role="alert">{message}</p>
        ))}

        <form {...formProps()} className="mt-7">
          <input type="hidden" {...register('merchandiseId', { value: variant.id })} />
          <input type="hidden" {...register('quantity', { value: result.boxes })} />
          <button
            type="submit"
            {...register('add')}
            disabled={!canAdd || pending}
            data-variant-id={variant.id}
            data-quantity={result.boxes}
            className="button-solid w-full"
          >
            {pending ? 'Adding…' : `Add ${result.boxes || '—'} ${result.boxes === 1 ? 'box' : 'boxes'} to cart`}
            <ArrowRight size={15} />
          </button>
        </form>
        {feedback === 'success' && (
          <p className="micro text-terracotta-ink mt-4 text-center" role="status">Added to your selection.</p>
        )}
        <p className="micro text-center text-charcoal/65 mt-4">
          {formatMoney(variant.price)} per box · {formatMoney(result.pricePerSquareMetre)} per m² (est.)
        </p>
      </div>
    </section>
  );
}
