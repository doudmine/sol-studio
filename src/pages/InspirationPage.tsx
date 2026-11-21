import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/ui/PageIntro';
import { useProjects } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/cn';

export function InspirationPage() {
  const { data: projects } = useProjects();
  const ref = useScrollReveal<HTMLDivElement>([projects.length]);

  return (
    <div ref={ref}>
      <PageIntro
        eyebrow="Inspiration — Architectural projects"
        title={<>Materials <span className="display-italic text-terracotta-ink">in place.</span></>}
        description="A study of surfaces as they are actually lived with — in houses, studios and rooms shaped by light, climate and the passage of time."
        meta={`${projects.length} projects`}
      />

      <section className="shell pb-24 md:pb-40">
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-20">
          {projects.map((project, index) => (
            <article key={project.handle} data-reveal className={cn(index % 2 === 1 && 'md:mt-24')}>
              <Link to={`/projects/${project.handle}`} className="group block">
                <div className="image-frame aspect-[4/5] md:aspect-[4/4]">
                  <img src={project.coverImage.url} alt={project.coverImage.altText ?? project.title} loading="lazy" />
                </div>
                <div className="flex items-start justify-between gap-6 pt-6">
                  <div>
                    <p className="micro text-terracotta-ink mb-3">{project.location} — {project.year}</p>
                    <h2 className="display text-[clamp(2.2rem,4vw,4rem)] leading-none transition-colors duration-500 group-hover:text-terracotta-ink">
                      {project.title}
                    </h2>
                    <p className="text-sm text-charcoal/65 mt-3 max-w-sm">{project.summary}</p>
                  </div>
                  <ArrowUpRight size={22} strokeWidth={1} className="shrink-0 mt-1 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
