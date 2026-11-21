import { Link } from 'react-router-dom';
import { Marquee } from '@/components/ui/Marquee';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { media } from '@/data/media';

export function Philosophy() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="bg-deep-black text-warm-white overflow-hidden">
      <div className="shell section-space">
        <div data-reveal className="grid lg:grid-cols-[0.28fr_0.72fr] gap-10">
          <p className="micro text-limestone/55">05 — Philosophy</p>
          <div>
            <h2 className="display text-[clamp(3rem,8.5vw,9rem)] leading-[0.88] max-w-5xl">
              We believe the surface is where <span className="display-italic text-terracotta">architecture</span> becomes touchable.
            </h2>
            <div className="grid md:grid-cols-2 gap-10 mt-16 md:mt-24 max-w-4xl ml-auto">
              <p className="text-sm leading-loose text-limestone/60">
                SŌL was founded on a simple conviction: that material is never a finishing gesture. It is the first
                decision — the ground from which space, light and daily ritual all emerge.
              </p>
              <p className="text-sm leading-loose text-limestone/60">
                We work between the quarry and the screen, translating the intelligence of natural stone into
                surfaces capable of contemporary architecture. Experimental by nature. Precise by discipline.
              </p>
            </div>
            <Link to="/about" className="button-outline !border-warm-white/35 hover:!bg-warm-white hover:!text-charcoal mt-12 inline-flex">
              Our point of view
            </Link>
          </div>
        </div>
      </div>

      <div data-reveal className="relative">
        <img
          src={media.architecture02.url}
          srcSet={media.architecture02.srcSet}
          sizes="100vw"
          alt={media.architecture02.altText ?? 'Architectural form'}
          loading="lazy"
          className="w-full h-[38vh] md:h-[56vh] object-cover opacity-45"
        />
        <div className="absolute inset-0 grid place-items-center">
          <p className="display-italic display text-[clamp(2.5rem,7vw,7rem)] text-warm-white text-center px-6">
            Designed by nature. Defined by architecture.
          </p>
        </div>
      </div>

      <Marquee
        items={['Explore the material world', 'Surfaces beyond the ordinary', 'Every surface tells a story', 'Material is the beginning']}
        reverse
      />
    </section>
  );
}
