import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { ArrowUpRight, Search } from 'lucide-react';
import { useSearch } from '@/hooks/useCommerce';
import { ProductCard } from '@/components/product/ProductCard';

const suggestions = ['Travertine', 'Marble', 'Outdoor', 'Matte', 'Large-format', 'Bathroom'];

export function SearchPage() {
  const [params, setParams] = useSearchParams();
  const queryParam = params.get('q') ?? '';
  const [input, setInput] = useState(queryParam);
  const { data: results } = useSearch(queryParam);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setParams(input.trim() ? { q: input.trim() } : {});
  };

  const hasQuery = queryParam.trim().length > 0;
  const total = results.products.length + results.collections.length + results.projects.length;

  return (
    <div className="shell pt-40 md:pt-48 pb-24 md:pb-36 min-h-screen">
      <div className="border-b border-charcoal/20 pb-10">
        <h1 className="micro text-terracotta-ink mb-6">Search the material world</h1>
        <form onSubmit={onSubmit} className="flex items-end gap-3 md:gap-5">
          <label htmlFor="site-search" className="sr-only">Search</label>
          <Search size={28} strokeWidth={1} className="mb-4 shrink-0" />
          <input
            id="site-search"
            autoFocus
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Try “travertine” or “outdoor”"
            className="flex-1 bg-transparent border-0 outline-none display text-[clamp(2rem,6vw,5rem)] placeholder:text-charcoal/50 py-2"
          />
          <button type="submit" className="micro link-line mb-4 shrink-0">Search</button>
        </form>
      </div>

      {!hasQuery ? (
        <div className="pt-16 max-w-3xl">
          <p className="text-sm text-charcoal/65 mb-6">Begin with a material, a finish or a place.</p>
          <div className="flex flex-wrap gap-3">
            {suggestions.map((suggestion) => (
              <button key={suggestion} type="button" onClick={() => { setInput(suggestion); setParams({ q: suggestion }); }} className="button-outline !min-h-[44px] !px-5 !text-[0.65rem]">
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="pt-14">
          <p className="micro text-charcoal/65 mb-12">
            {total} {total === 1 ? 'result' : 'results'} for <span className="text-charcoal">“{queryParam}”</span>
          </p>

          {total === 0 && (
            <div className="py-20 border border-charcoal/15 text-center">
              <p className="display text-4xl mb-4">Nothing found.</p>
              <p className="text-sm text-charcoal/65 mb-8">Try a broader term — a material, a tone or an application.</p>
              <Link to="/collections" className="button-outline">Browse collections</Link>
            </div>
          )}

          {results.collections.length > 0 && (
            <section className="mb-16">
              <h2 className="micro mb-6">Collections</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.collections.map((collection) => (
                  <Link key={collection.handle} to={`/collections/${collection.handle}`} className="group">
                    <div className="image-frame aspect-[16/10] mb-4">
                      {collection.image && <img src={collection.image.url} alt="" loading="lazy" />}
                    </div>
                    <p className="display text-2xl group-hover:text-terracotta-ink transition-colors">{collection.title}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {results.products.length > 0 && (
            <section className="mb-16">
              <h2 className="micro mb-8">Surfaces</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
                {results.products.map((product, index) => (
                  <ProductCard key={product.handle} product={product} priority={index < 3} />
                ))}
              </div>
            </section>
          )}

          {results.projects.length > 0 && (
            <section>
              <h2 className="micro mb-6">Projects</h2>
              <div className="border-t border-charcoal/20">
                {results.projects.map((project) => (
                  <Link key={project.handle} to={`/projects/${project.handle}`} className="group flex items-center gap-6 py-6 border-b border-charcoal/15">
                    <div className="image-frame w-24 h-20 shrink-0">
                      <img src={project.coverImage.url} alt="" loading="lazy" />
                    </div>
                    <div>
                      <p className="display text-3xl group-hover:text-terracotta-ink transition-colors">{project.title}</p>
                      <p className="micro text-charcoal/65 mt-1">{project.location} · {project.year}</p>
                    </div>
                    <ArrowUpRight size={18} strokeWidth={1.2} className="ml-auto" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
