import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import { media } from '@/data/media';
import { useHeroIntro } from '@/hooks/useScrollReveal';

export function Hero() {
  const ref = useHeroIntro<HTMLElement>();

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-deep-black text-warm-white">
      <img
        data-hero-image
        src={media.hero.url}
        srcSet={media.hero.srcSet}
        sizes="100vw"
        alt={media.hero.altText ?? 'Architectural interior'}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-deep-black/45 via-deep-black/20 to-deep-black/70" />

      <span
        aria-hidden="true"
        className="absolute left-1/2 top-[19%] -translate-x-1/2 display text-[clamp(8rem,26vw,30rem)] leading-none tracking-[0.08em] text-warm-white/[0.09] whitespace-nowrap select-none"
      >
        SŌL
      </span>

      <div className="shell relative h-full flex flex-col justify-between pt-32 md:pt-40 pb-10 md:pb-14">
        <div data-hero-fade className="flex justify-between items-start">
          <p className="micro max-w-[16ch] leading-relaxed text-warm-white/75">
            Experimental<br />architectural materials
          </p>
          <p className="micro text-warm-white/60 hidden md:block">Est. 2024 — Casablanca / Worldwide</p>
        </div>

        <div className="max-w-5xl">
          <div className="overflow-hidden">
            <h1 className="display text-[clamp(3.6rem,10.5vw,10.5rem)] leading-[0.85]">
              <span data-hero-line className="block">Material is</span>
              <span data-hero-line className="block display-italic pl-[8vw] md:pl-[14vw]">the beginning.</span>
            </h1>
          </div>

          <div data-hero-fade className="mt-10 md:mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <Link to="/collections" className="button-solid !bg-warm-white !text-charcoal hover:!bg-terracotta hover:!text-warm-white">
              Discover collections <ArrowDownRight size={16} strokeWidth={1.3} />
            </Link>
            <p className="text-sm text-warm-white/70 max-w-xs leading-relaxed">
              Surfaces, spaces and the quiet architecture of contemporary living.
            </p>
          </div>
        </div>

        <div data-hero-fade className="flex justify-between items-end">
          <p className="micro text-warm-white/50">Scroll to explore</p>
          <p className="micro text-warm-white/50 hidden sm:block">01 — 07</p>
        </div>
      </div>
    </section>
  );
}
