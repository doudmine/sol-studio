import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useProject, useProjects, useProducts } from '@/hooks/useCommerce';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { ProductGrid } from '@/components/product/ProductGrid';

export function ProjectPage() {
  const { handle } = useParams<{ handle: string }>();
  const { project } = useProject(handle);
  const { data: projects } = useProjects();
  const { data: allProducts } = useProducts();
  const ref = useScrollReveal<HTMLDivElement>([handle]);

  if (!project) {
    return (
      <div className="shell pt-48 pb-32 text-center">
        <p className="display text-5xl mb-6">Project not found.</p>
        <Link to="/inspiration" className="button-outline">Back to inspiration</Link>
      </div>
    );
  }

  const materials = allProducts.filter((product) => project.products.includes(product.handle));
  const nextProject = projects[(projects.findIndex((item) => item.handle === project.handle) + 1) % projects.length];

  return (
    <div ref={ref}>
      <header className="relative h-[76vh] min-h-[520px] overflow-hidden bg-deep-black text-warm-white">
        <img src={project.coverImage.url} srcSet={project.coverImage.srcSet} sizes="100vw" alt={project.coverImage.altText ?? project.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black/85 via-deep-black/20 to-deep-black/40" />
        <div className="shell relative h-full flex flex-col justify-between pt-32 pb-12">
          <Link to="/inspiration" className="micro link-line inline-flex items-center gap-2 w-fit"><ArrowLeft size={14} /> All projects</Link>
          <div>
            <p className="micro text-terracotta-light mb-5">{project.type} — {project.location} — {project.year}</p>
            <h1 className="display text-[clamp(4rem,12vw,13rem)] leading-[0.82]">{project.title}</h1>
          </div>
        </div>
      </header>

      <section className="shell section-space">
        <div className="grid lg:grid-cols-[0.3fr_0.7fr] gap-10 lg:gap-20">
          <div data-reveal>
            <p className="micro text-terracotta-ink mb-4">The brief</p>
            <p className="text-sm leading-relaxed text-charcoal/65 max-w-xs">{project.summary}</p>
          </div>
          <div data-reveal className="space-y-8 max-w-3xl">
            {project.story.map((paragraph, index) => (
              <p key={index} className={index === 0 ? 'display text-[clamp(1.8rem,3.2vw,3.2rem)] leading-[1.15]' : 'text-[0.98rem] leading-loose text-charcoal/65'}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-limestone/50 py-16 md:py-24">
        <div className="shell grid grid-cols-1 sm:grid-cols-2 gap-4" data-stagger>
          {project.gallery.map((image, index) => (
            <div key={image.id} className={image.id.includes('material') || index === 1 ? 'aspect-[4/5]' : 'aspect-[4/3]'}>
              <div className="image-frame h-full">
                <img src={image.url} alt={image.altText ?? project.title} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="shell section-space">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-14">
          <div>
            <p className="micro text-terracotta-ink mb-5">Materials used</p>
            <h2 className="display text-[clamp(2.8rem,6vw,6rem)] leading-[0.9]">Specified here.</h2>
          </div>
          <Link to="/collections" className="link-line micro flex items-center gap-3">
            All collections <ArrowUpRight size={15} strokeWidth={1.2} />
          </Link>
        </div>
        <ProductGrid products={materials} columns={3} />
      </section>

      {nextProject && (
        <Link to={`/projects/${nextProject.handle}`} className="group block bg-deep-black text-warm-white">
          <div className="shell py-20 md:py-28">
            <p className="micro text-limestone/55 mb-6">Next project</p>
            <div className="flex justify-between items-end gap-8">
              <h2 className="display text-[clamp(3rem,9vw,9rem)] leading-[0.85] transition-colors duration-500 group-hover:text-terracotta-light">
                {nextProject.title}
              </h2>
              <ArrowUpRight size={36} strokeWidth={1} className="shrink-0 transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
            </div>
          </div>
        </Link>
      )}
    </div>
  );
}
