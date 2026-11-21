import { Link } from 'react-router-dom';
import { PageIntro } from '@/components/ui/PageIntro';
import { Marquee } from '@/components/ui/Marquee';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { media } from '@/data/media';

export function AboutPage() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      <PageIntro
        eyebrow="About — The studio"
        title={<>A material <span className="display-italic text-terracotta-ink">point of view.</span></>}
        description="SŌL is an experimental architectural materials destination. We work at the intersection of surface, space and contemporary living."
        meta="Est. 2024"
      />

      <section className="shell pb-24 md:pb-36">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7" data-reveal>
            <div className="image-frame aspect-[4/3]">
              <img src={media.interior01.url} alt={media.interior01.altText ?? 'Minimal interior'} />
            </div>
          </div>
          <div className="lg:col-span-5 lg:pt-16" data-reveal>
            <p className="micro text-terracotta-ink mb-7">Our position</p>
            <p className="display text-[clamp(1.9rem,3.2vw,3.1rem)] leading-[1.14] mb-9">
              Material is not the last layer of a project. It is the first thought.
            </p>
            <p className="text-sm leading-loose text-charcoal/65 mb-6">
              We began with a frustration: the world of architectural surfaces was divided between the beautiful
              and the practical, the experimental and the available. SŌL exists to close that distance.
            </p>
            <p className="text-sm leading-loose text-charcoal/65">
              We curate and develop surfaces with the discernment of a studio and the discipline of an architect —
              materials that perform as well as they look, and that carry the intelligence of the natural world into
              contemporary space.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-warm-white section-space">
        <div className="shell">
          <div data-reveal className="grid lg:grid-cols-[0.3fr_0.7fr] gap-10 mb-20">
            <p className="micro text-limestone/55">What guides us</p>
            <h2 className="display text-[clamp(3rem,7vw,7.5rem)] leading-[0.9]">
              Three convictions, <span className="display-italic text-terracotta-light">held firmly.</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 border-t border-warm-white/15" data-stagger>
            {[
              { n: '01', title: 'Material first', copy: 'Every project begins with the surface. Form, light and use follow from that first decision.' },
              { n: '02', title: 'Honest expression', copy: 'We favour materials that reveal their nature — the pore, the vein, the trace of making.' },
              { n: '03', title: 'Built to last', copy: ' Beauty is inseparable from performance. Our surfaces are selected for a long life in real space.' },
            ].map((item) => (
              <div key={item.n} className="border-b md:border-b-0 md:border-r border-warm-white/15 px-0 md:px-9 py-10 first:md:pl-0 last:md:border-r-0">
                <p className="micro text-terracotta-light mb-8">{item.n}</p>
                <h3 className="display text-4xl mb-5">{item.title}</h3>
                <p className="text-sm leading-relaxed text-limestone/55">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section-space" data-reveal>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="micro text-terracotta-ink mb-6">From the studio</p>
            <h2 className="display text-[clamp(3rem,6vw,6rem)] leading-[0.9] mb-8">
              Every surface tells a <span className="display-italic">story.</span>
            </h2>
            <p className="text-sm leading-loose text-charcoal/65 max-w-lg mb-8">
              Our role is to help you find the one that belongs to yours — with honest guidance on application,
              format and the way a material will age in your particular light.
            </p>
            <Link to="/contact" className="button-solid">Speak with the studio</Link>
          </div>
          <div className="image-frame aspect-[4/5]">
            <img src={media.material05.url} alt={media.material05.altText ?? 'Marble detail'} loading="lazy" />
          </div>
        </div>
      </section>

      <Marquee items={['Material is the beginning', 'Surfaces beyond the ordinary', 'Designed by nature']} />
    </div>
  );
}
