import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { ArrowLeft, ArrowUpRight, Check, Plus } from 'lucide-react';
import { ProductGallery } from '@/components/product/ProductGallery';
import { VariantSelector } from '@/components/product/VariantSelector';
import { QuantityCalculator } from '@/components/product/QuantityCalculator';
import { UnitPurchase } from '@/components/product/UnitPurchase';
import { TechnicalDocuments } from '@/components/product/TechnicalDocuments';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useCompare } from '@/context/CompareContext';
import { useProduct, useProjects, useRelatedProducts } from '@/hooks/useCommerce';
import { useVariantSelection } from '@/hooks/useVariantSelection';
import { buildVariantParams } from '@/lib/variant-url';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { formatMoney } from '@/lib/money';
import { pricePerSquareMetre } from '@/lib/calculator';
import { cn } from '@/lib/cn';
import type { Product } from '@/types/commerce';

export function ProductPage() {
  const { handle } = useParams<{ handle: string }>();
  const { product } = useProduct(handle);

  if (!product) {
    return (
      <div className="shell pt-48 pb-32 text-center">
        <p className="display text-5xl mb-6">Product not found.</p>
        <Link to="/collections" className="button-outline">Back to collections</Link>
      </div>
    );
  }

  return <ProductDetail key={product.handle} product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const handle = product.handle;
  const { data: related } = useRelatedProducts(handle);
  const { data: projects } = useProjects();
  const { isComparing, toggle } = useCompare();
  const ref = useScrollReveal<HTMLDivElement>([handle]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);
  const { selection, variant, status, needsCanonicalUrl } = useVariantSelection(product, searchParams);

  // Direct links with partial/invalid options are rewritten to the resolved
  // variant so the URL always describes what the shopper sees.
  useEffect(() => {
    if (!needsCanonicalUrl) return;
    setSearchParams(buildVariantParams(product, selection, searchParams), {
      replace: true,
      preventScrollReset: true,
    });
  }, [needsCanonicalUrl, product, selection, searchParams, setSearchParams]);

  const onSelectVariant = (name: string, value: string) => {
    setSearchParams(buildVariantParams(product, { ...selection, [name]: value }, searchParams), {
      replace: true,
      preventScrollReset: true,
    });
  };
  const selectedVariant = variant ?? product.variants[0];
  const coverage = selectedVariant.metafields?.coveragePerBox ?? product.metafields.coveragePerBox;
  const coverageIsDemo = product.metafields.demonstrationFields?.includes('coveragePerBox') ?? false;
  const perSqm = pricePerSquareMetre(selectedVariant.price, coverage);
  const isArea = product.metafields.pricingUnit === 'area';
  const relatedProjects = projects.filter((project) => project.products.includes(product.handle));
  const comparing = isComparing(product.handle);

  const specs: Array<[string, string]> = [
    ['Collection', product.collections.map((c) => c.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')).join(' / ')],
    ['Material', product.metafields.material],
    ['Finish', product.metafields.finish || selectedVariant.selectedOptions.find((o) => /finish|colour|color/i.test(o.name))?.value || '—'],
    ['Dimensions', product.metafields.dimensions],
    ['Thickness', product.metafields.thickness],
    ['Origin', product.metafields.origin],
    ['Surface', product.metafields.surface],
    ['Texture', product.metafields.texture],
    ['Application', product.metafields.application.join(', ')],
    ['Tiles per box', String(product.metafields.tilesPerBox ?? product.metafields.piecesPerBox)],
    ['Slip resistance', product.metafields.slipResistance ?? '—'],
    ['Water absorption', product.metafields.waterAbsorption ?? '—'],
  ];

  return (
    <div ref={ref}>
      <div className="shell pt-28 md:pt-36 pb-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-3 micro text-charcoal/65">
          <Link to="/collections" className="link-line inline-flex items-center gap-2"><ArrowLeft size={13} /> Collections</Link>
          <span>/</span>
          <Link to={`/collections/${product.collections[0]}`} className="link-line">
            {product.collections[0]?.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </Link>
          <span>/</span>
          <span className="text-charcoal">{product.title}</span>
        </nav>
      </div>

      <section className="shell pb-20 md:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery product={product} />
          </div>

          <div className="lg:col-span-5">
            <p className="micro text-terracotta-ink mb-4">{product.productType} — {product.subtitle}</p>
            <h1 className="display text-[clamp(3rem,6vw,6rem)] leading-[0.9] mb-6">{product.title}</h1>

            <div className="flex items-baseline gap-5 border-b border-charcoal/15 pb-7 mb-8">
              <span className="display text-4xl tabular-nums">
                {isArea ? formatMoney(perSqm) : formatMoney(selectedVariant.price)}
              </span>
              <span className="micro text-charcoal/65">{isArea ? 'per m² (est.)' : 'per unit'}</span>
              {isArea && (
                <span className="micro text-charcoal/65 ml-auto">{formatMoney(selectedVariant.price)} / box</span>
              )}
            </div>

            <p className="text-sm leading-loose text-charcoal/65 mb-10 max-w-xl">{product.description}</p>

            <div className="mb-10">
              <VariantSelector product={product} selection={selection} variant={selectedVariant} onSelect={onSelectVariant} />
            </div>

            {status === 'invalid' && (
              <p className="text-xs text-terracotta-ink mb-5" role="status">
                Those options are not available together. Showing the closest available configuration.
              </p>
            )}

            {isArea && coverage > 0 ? (
              <QuantityCalculator
                product={product}
                variant={selectedVariant}
                onQuantityChange={setPurchaseQuantity}
                coverageIsDemo={coverageIsDemo}
              />
            ) : isArea ? (
              <div className="border border-charcoal/20 p-6 md:p-8" role="status">
                <p className="micro mb-3">Quantity unavailable</p>
                <p className="text-sm text-charcoal/65 leading-relaxed">
                  Coverage per box is not supplied for this product. Connect Shopify metafields to enable
                  the square-metre calculator. No price is estimated.
                </p>
              </div>
            ) : (
              <UnitPurchase
                product={product}
                variant={selectedVariant}
                onQuantityChange={setPurchaseQuantity}
              />
            )}

            {/* Phase 4 boundary: the resolved Shopify variant ID and quantity. */}
            <div
              className="hidden"
              aria-hidden="true"
              data-shopify-purchase=""
              data-variant-id={selectedVariant?.id ?? ''}
              data-quantity={purchaseQuantity}
            />

            <div className="flex flex-wrap gap-3 mt-6">
              <Link to={`/contact?product=${product.handle}`} className="button-outline flex-1 min-w-[190px]">
                Request a sample
              </Link>
              <button
                type="button"
                onClick={() => toggle(product.handle)}
                aria-pressed={comparing}
                className={cn('button-outline flex-1 min-w-[190px]', comparing && '!bg-charcoal !text-warm-white')}
              >
                {comparing ? <Check size={15} /> : <Plus size={15} />}
                {comparing ? 'In comparison' : 'Compare'}
              </button>
            </div>

            <div className="mt-12 border-t border-charcoal/20 pt-9">
              <p className="micro mb-6">Specification</p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-3 border-b border-charcoal/10">
                    <dt className="text-xs text-charcoal/65">{label}</dt>
                    <dd className="text-xs text-right max-w-[58%]">{value}</dd>
                  </div>
                ))}
              </dl>
              {product.metafields.demonstrationFields?.some((field) =>
                field === 'coveragePerBox' || field === 'tilesPerBox',
              ) && (
                <p className="micro text-charcoal/65 mt-5">
                  Packaging values (coverage / tiles per box) are demonstration data, not Shopify product facts.
                </p>
              )}
            </div>

            <div className="mt-12">
              <TechnicalDocuments product={product} coverage={coverage} />
            </div>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="bg-deep-black text-warm-white section-space">
          <div className="shell">
            <p className="micro text-terracotta-light mb-8">Seen in context</p>
            <div className="grid md:grid-cols-2 gap-8">
              {relatedProjects.slice(0, 2).map((project) => (
                <Link key={project.handle} to={`/projects/${project.handle}`} className="group">
                  <div className="image-frame aspect-[16/10] mb-6">
                    <img src={project.coverImage.url} alt={project.coverImage.altText ?? project.title} loading="lazy" />
                  </div>
                  <div className="flex justify-between items-end gap-4">
                    <div>
                      <p className="micro text-limestone/55 mb-2">{project.location}</p>
                      <h3 className="display text-4xl">{project.title}</h3>
                    </div>
                    <ArrowUpRight size={20} strokeWidth={1} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="shell section-space">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-14">
          <div>
            <p className="micro text-terracotta-ink mb-5">Continue exploring</p>
            <h2 className="display text-[clamp(2.8rem,6vw,6rem)] leading-[0.9]">Related surfaces.</h2>
          </div>
          <Link to="/collections" className="link-line micro flex items-center gap-3">
            All collections <ArrowUpRight size={15} strokeWidth={1.2} />
          </Link>
        </div>
        <ProductGrid products={related} columns={4} />
      </section>
    </div>
  );
}
