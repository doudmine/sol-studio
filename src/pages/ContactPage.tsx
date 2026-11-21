import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageIntro } from '@/components/ui/PageIntro';
import { useProduct, useProducts } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export function ContactPage() {
  const [params] = useSearchParams();
  const productHandle = params.get('product') ?? '';
  const { product } = useProduct(productHandle || undefined);
  const { data: products } = useProducts();
  const ref = useScrollReveal<HTMLDivElement>();

  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    project: 'Residential',
    area: '',
    product: productHandle,
    message: '',
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div ref={ref}>
      <PageIntro
        eyebrow="Contact — Start a conversation"
        title={<>Let's talk <span className="display-italic text-terracotta-ink">material.</span></>}
        description="Tell us about your space. We can advise on surfaces, formats, quantities and the way a material will behave in your particular context."
        meta="Studio / Worldwide"
      />

      <section className="shell pb-24 md:pb-36">
        <div className="grid lg:grid-cols-[0.32fr_0.68fr] gap-14 lg:gap-24">
          <aside data-reveal>
            <p className="micro text-terracotta-ink mb-8">The studio</p>
            <address className="not-italic text-sm leading-loose text-charcoal/65 space-y-1">
              <p>Studio 14, Rue des Ateliers</p>
              <p>Casablanca 20000, Morocco</p>
              <p className="pt-5"><a href="mailto:hello@sol-material.com" className="link-line">hello@sol-material.com</a></p>
              <p><a href="tel:+212500000000" className="link-line">+212 500 000 000</a></p>
            </address>

            <div className="mt-12 border-t border-charcoal/20 pt-8">
              <p className="micro mb-4">Hours</p>
              <p className="text-sm text-charcoal/65">Monday — Friday<br />09:00 — 18:00 (WET)</p>
            </div>

            <div className="mt-12 border-t border-charcoal/20 pt-8">
              <p className="micro mb-4">Sample requests</p>
              <p className="text-sm leading-relaxed text-charcoal/65">
                Sample requests are handled directly by the studio. Select a product below and we will prepare the details.
              </p>
            </div>
          </aside>

          <div data-reveal>
            <div className="flex items-baseline justify-between border-b border-charcoal/20 pb-5 mb-10">
              <h2 className="display text-4xl md:text-5xl">Request a sample</h2>
              <span className="micro text-charcoal/65">Form 01</span>
            </div>

            {sent ? (
              <div className="border border-terracotta/50 p-8 md:p-12" role="status">
                <p className="micro text-terracotta-ink mb-4">Demonstration only</p>
                <p className="display text-4xl mb-4">Thank you — but nothing was sent.</p>
                <p className="text-sm text-charcoal/65 max-w-lg leading-relaxed">
                  This is a frontend prototype. Your request was not stored, emailed or submitted anywhere. A live
                  store would connect this form to a service or Shopify metafield.
                </p>
                <button type="button" onClick={() => setSent(false)} className="button-outline mt-8">Send another request</button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
                <div>
                  <label htmlFor="contact-name" className="micro block text-charcoal/65 mb-2">Name</label>
                  <input id="contact-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field" placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="contact-email" className="micro block text-charcoal/65 mb-2">Email</label>
                  <input id="contact-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field" placeholder="you@studio.com" />
                </div>
                <div>
                  <label htmlFor="contact-project" className="micro block text-charcoal/65 mb-2">Project type</label>
                  <select id="contact-project" value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} className="field cursor-pointer">
                    <option>Residential</option>
                    <option>Commercial</option>
                    <option>Hospitality</option>
                    <option>Public space</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-area" className="micro block text-charcoal/65 mb-2">Approx. area (m²)</label>
                  <input id="contact-area" type="number" min="0" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className="field" placeholder="e.g. 45" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-product" className="micro block text-charcoal/65 mb-2">Product of interest {product && <span className="text-terracotta-ink normal-case tracking-normal">— {product.title}</span>}</label>
                  <select id="contact-product" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} className="field cursor-pointer">
                    <option value="">Not sure yet</option>
                    {products.map((item) => (
                      <option key={item.handle} value={item.handle}>{item.title}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="micro block text-charcoal/65 mb-2">Tell us about the space</label>
                  <textarea id="contact-message" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="field resize-none" placeholder="Light, context, timeline, anything relevant…" />
                </div>
                <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-2">
                  <button type="submit" className="button-solid">Submit request</button>
                  <p className="text-xs text-charcoal/65 max-w-xs">Prototype form — no data leaves your browser.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
