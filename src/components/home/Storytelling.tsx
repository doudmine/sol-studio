import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useProjects } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

export function Storytelling() {
  const { data: projects } = useProjects();
  const ref = useScrollReveal<HTMLElement>([projects.length]);
  const featured = projects.slice(0, 2);

  return (
    <section ref={ref} className="section-space bg-warm-white">
      <div className="shell">
        <div data-reveal className="mb-16 md:mb-24">
          <SectionLabel index="04">In context</SectionLabel>
          <h2 className="display text-[clamp(3rem,7vw,7rem)] leading-[0.9] mt-8 max-w-4xl">
            Material, <span className="display-italic text-terracotta-ink">in the wild.</span>
          </h2>
        </div>

        <div className="space-y-24 md:space-y-36">
          {featured.map((project, index) => (
            <article
              key={project.handle}
              data-reveal
              className={cn(
                'grid lg:grid-cols-12 gap-10 lg:gap-16 items-center',
                index % 2 === 1 && 'lg:[&>*:first-child]:order-2',
              )}
            >
              <div className="lg:col-span-7">
                <Link to={`/projects/${project.handle}`} className="image-frame block aspect-[4/3] md:aspect-[16/11]">
                  <img src={project.coverImage.url} srcSet={project.coverImage.srcSet} sizes="(max-width: 1024px) 100vw, 58vw" alt={project.coverImage.altText ?? project.title} loading="lazy" />
                </Link>
              </div>
              <div className="lg:col-span-5">
                <p className="micro text-terracotta-ink mb-6">{project.location} — {project.year}</p>
                <h3 className="display text-[clamp(2.8rem,5vw,5rem)] leading-[0.92] mb-7">{project.title}</h3>
                <p className="text-[0.98rem] leading-relaxed text-charcoal/65 max-w-md mb-6">{project.summary}</p>
                <p className="text-sm leading-relaxed text-charcoal/65 max-w-md hidden md:block">
                  {project.story[0]}
                </p>
                <Link to={`/projects/${project.handle}`} className="link-line micro mt-9 inline-flex items-center gap-3">
                  Read the project <ArrowUpRight size={15} strokeWidth={1.2} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div data-reveal className="mt-20 md:mt-28 flex justify-center">
          <Link to="/inspiration" className="button-outline">
            All architectural projects <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
