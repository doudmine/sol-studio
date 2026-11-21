import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  stagger?: boolean;
}

/** Marks a node for the GSAP scroll-reveal timeline. */
export function Reveal({ children, as: Tag = 'div', className, stagger = false }: RevealProps) {
  return (
    <Tag className={className} {...(stagger ? { 'data-stagger': true } : { 'data-reveal': true })}>
      {children}
    </Tag>
  );
}

export function SectionLabel({ index, children, light = false }: { index?: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={cn('flex items-center gap-4', light ? 'text-limestone/60' : 'text-charcoal/65')}>
      {index && <span className="micro">{index}</span>}
      <span className="micro whitespace-nowrap">{children}</span>
      <span className={cn('h-px flex-1', light ? 'bg-limestone/25' : 'bg-charcoal/20')} />
    </div>
  );
}
