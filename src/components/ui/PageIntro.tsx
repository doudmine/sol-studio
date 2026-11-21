import type { ReactNode } from 'react';

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  meta?: string;
}

export function PageIntro({ eyebrow, title, description, meta }: PageIntroProps) {
  return (
    <header className="shell pt-40 md:pt-48 pb-16 md:pb-24">
      <div className="flex items-start justify-between gap-8 border-b border-charcoal/20 pb-8">
        <div>
          <p className="micro mb-6 text-terracotta-ink">{eyebrow}</p>
          <h1 className="display text-[clamp(3.5rem,10vw,10rem)] leading-[0.86] max-w-5xl">{title}</h1>
        </div>
        {meta && <p className="micro mt-3 shrink-0 text-charcoal/65">{meta}</p>}
      </div>
      {description && (
        <p className="mt-10 max-w-2xl text-[1.05rem] leading-relaxed text-charcoal/70 md:ml-auto md:mr-[10%]">
          {description}
        </p>
      )}
    </header>
  );
}
