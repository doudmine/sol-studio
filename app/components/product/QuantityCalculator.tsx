import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Calculator, Info } from 'lucide-react';
import type { Product, ProductVariant } from '@/types/commerce';
import { calculateQuantity } from '@/lib/calculator';
import { formatMoney } from '@/lib/money';
import { useCart } from '@/context/CartContext';
import { useUI } from '@/context/UIContext';

interface QuantityCalculatorProps {
  product: Product;
  variant: ProductVariant;
  onQuantityChange?: (quantity: number) => void;
}

export function QuantityCalculator({ product, variant, onQuantityChange }: QuantityCalculatorProps) {
  const [area, setArea] = useState('');
  const [waste, setWaste] = useState('10');
  const { addLine } = useCart();
  const { openCart } = useUI();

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

  const onAdd = () => {
    if (!result.valid || result.boxes === 0) return;
    addLine({
      variantId: variant.id,
      quantity: result.boxes,
      productHandle: product.handle,
      productTitle: product.title,
      variantTitle: variant.title,
      price: variant.price,
      image: variant.image ?? product.featuredImage,
      dimensions: product.metafields.dimensions,
      coveragePerBox: coverage,
    });
    openCart();
  };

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
          <p className="text-[0.68rem] text-terracotta-ink mt-3">
            Coverage and tiles per box are clearly labelled demonstration values; connect Shopify metafields to use supplier data.
          </p>
        </div>

        {result.error && <p className="text-sm text-terracotta-ink mt-4" role="status">{result.error}</p>}

        <button
          type="button"
          onClick={onAdd}
          disabled={!result.valid || result.boxes === 0 || !variant.available}
          data-variant-id={variant.id}
          data-quantity={result.boxes}
          className="button-solid w-full mt-7"
        >
          Add {result.boxes || '—'} {result.boxes === 1 ? 'box' : 'boxes'} to cart
          <ArrowRight size={15} />
        </button>
        <p className="micro text-center text-charcoal/65 mt-4">
          {formatMoney(variant.price)} per box · {formatMoney(result.pricePerSquareMetre)} per m²
        </p>
      </div>
    </section>
  );
}
