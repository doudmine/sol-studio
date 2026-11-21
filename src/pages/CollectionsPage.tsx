import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/ui/PageIntro';
import { useCollections } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/cn';

export function CollectionsPage() {
  const { data: collections } = useCollections();
  const ref = useScrollReveal<HTMLDivElement>([collections.length]);

  return (
    <div ref={ref}>
      <PageIntro
        eyebrow="The index — 01 / 06"
        title={<>Material <span className="display-italic text-terracotta-ink">families.</span></>}
        description="Every collection begins with a question about how a surface should behave — in light, underfoot, over time. Explore the six families that make up the SŌL material world."
        meta="Six collections"
      />

      <section className="shell pb-24 md:pb-40">
        <div className="border-t border-charcoal/20">
          {collections.map((collection, index) => (
            <Link
              key={collection.handle}
              to={`/collections/${collection.handle}`}
              data-reveal
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-10 md:py-14 border-b border-charcoal/20 items-center"
            >
              <div className="lg:col-span-1">
                <span className="micro text-charcoal/65">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="lg:col-span-4">
                <h2 className="display text-[clamp(2.4rem,4.5vw,4.5rem)] leading-none transition-colors duration-500 group-hover:text-terracotta-ink">
                  {collection.title}
                </h2>
                <p className="micro text-charcoal/65 mt-4">{collection.eyebrow} · {collection.products.length} surfaces</p>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-charcoal/65 max-w-md">{collection.description}</p>
              </div>
              <div className="lg:col-span-3">
                <div className={cn('image-frame aspect-[16/10] lg:aspect-[4/3]', index % 2 === 0 ? 'lg:ml-4' : 'lg:mr-4')}>
                  {collection.image && <img src={collection.image.url} alt={collection.image.altText ?? collection.title} loading="lazy" />}
                </div>
              </div>
              <ArrowUpRight size={20} strokeWidth={1.1} className="hidden lg:block justify-self-end -mt-20 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
