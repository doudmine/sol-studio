import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import { useCollections } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

const placements = [
  'md:col-span-7 md:row-span-2 aspect-[4/5] md:aspect-auto md:min-h-[560px]',
  'md:col-span-5 aspect-[4/3]',
  'md:col-span-5 aspect-[4/3]',
  'md:col-span-4 aspect-[3/4]',
  'md:col-span-4 aspect-[3/4]',
  'md:col-span-4 aspect-[3/4]',
];

export function CollectionDiscovery() {
  const { data: collections } = useCollections();
  const ref = useScrollReveal<HTMLElement>([collections.length]);

  return (
    <section ref={ref} className="section-space bg-warm-white">
      <div className="shell">
        <div data-reveal className="grid lg:grid-cols-[1fr_0.65fr] gap-10 items-end mb-14 md:mb-20">
          <div>
            <SectionLabel index="01">Collections</SectionLabel>
            <h2 className="display text-[clamp(3rem,7vw,7rem)] leading-[0.9] mt-8">
              Surfaces, <span className="display-italic text-terracotta-ink">considered.</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-charcoal/65 max-w-md lg:pb-3">
            Six material families, each developed around a distinct architectural impulse — from the warmth of
            travertine to the monumentality of a three-metre slab.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4" data-stagger>
          {collections.map((collection, index) => (
            <Link
              key={collection.handle}
              to={`/collections/${collection.handle}`}
              className={cn('group relative block image-frame', placements[index] ?? 'md:col-span-4 aspect-[3/4]')}
            >
              {collection.image && (
                <img src={collection.image.url} srcSet={collection.image.srcSet} sizes="(max-width: 768px) 100vw, 58vw" alt={collection.image.altText ?? collection.title} loading="lazy" />
              )}
              <div className="absolute inset-0 bg-deep-black/0 group-hover:bg-deep-black/25 transition-colors duration-700" />
              <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 flex items-end justify-between gap-4 text-warm-white">
                <div>
                  <p className="micro mb-2 text-warm-white/65">{collection.eyebrow}</p>
                  <h3 className="display text-[1.9rem] md:text-[2.6rem] leading-none">{collection.title}</h3>
                </div>
                <ArrowUpRight size={22} strokeWidth={1.1} className="shrink-0 transition-transform duration-700 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
