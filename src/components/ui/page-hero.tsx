import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  tone?: 'light' | 'tint' | 'navy';
  className?: string;
  breadcrumbs?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  tone = 'light',
  className,
  breadcrumbs,
}: PageHeroProps) {
  const inverted = tone === 'navy';
  return (
    <section
      className={cn(
        'relative overflow-hidden border-b border-line/60',
        tone === 'light' && 'bg-white',
        tone === 'tint' && 'bg-tint',
        tone === 'navy' && 'border-navy/50 bg-navy',
        className,
      )}
    >
      {tone === 'tint' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full border border-primary/10"
        />
      )}
      {inverted && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-soft opacity-[0.08]" />
      )}
      <div className="container-page relative pb-14 pt-8 sm:pb-20 sm:pt-12">
        {breadcrumbs && <div className="mb-7">{breadcrumbs}</div>}
        <div className="max-w-4xl">
          <p className={cn('eyebrow mb-5', inverted && 'text-[#8FD4C2]')}>{eyebrow}</p>
          <h1 className={cn('display-title max-w-4xl', inverted ? 'text-white' : 'text-ink')}>
            {title}
          </h1>
          <p className={cn('lead mt-6 max-w-2xl', inverted ? 'text-white/75' : 'text-muted')}>
            {description}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
