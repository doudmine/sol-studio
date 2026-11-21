import { useScrollReveal } from '@/hooks/useScrollReveal';
import { SectionLabel } from '@/components/ui/Reveal';
import { MaterialExplorer } from '@/components/material/MaterialExplorer';

export function MaterialSection() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section ref={ref} className="section-space bg-warm-white">
      <div className="shell">
        <div data-reveal className="mb-14 md:mb-20">
          <SectionLabel index="02">Material exploration</SectionLabel>
        </div>
        <MaterialExplorer />
      </div>
    </section>
  );
}
