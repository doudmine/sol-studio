import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'solid' | 'outline' | 'text';

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

interface ButtonProps extends CommonProps {
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  'aria-label'?: string;
}

export function Button({ children, variant = 'solid', className, ...rest }: ButtonProps) {
  const styles =
    variant === 'solid'
      ? 'button-solid'
      : variant === 'outline'
        ? 'button-outline'
        : 'inline-flex items-center gap-2 micro link-line py-2';
  return (
    <button className={cn(styles, className)} {...rest}>
      {children}
    </button>
  );
}

interface LinkButtonProps extends CommonProps {
  to: string;
  external?: boolean;
}

export function LinkButton({ to, children, variant = 'solid', className, external }: LinkButtonProps) {
  const styles =
    variant === 'solid'
      ? 'button-solid'
      : variant === 'outline'
        ? 'button-outline'
        : 'inline-flex items-center gap-2 micro link-line py-2';
  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer" className={cn(styles, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link to={to} className={cn(styles, className)}>
      {children}
    </Link>
  );
}

export function ArrowLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cn('group inline-flex items-center gap-3 link-line', className)}>
      <span>{children}</span>
      <ArrowUpRight size={16} strokeWidth={1.4} className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
    </Link>
  );
}
