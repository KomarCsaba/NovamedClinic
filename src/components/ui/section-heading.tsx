import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  inverted?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  inverted = false,
  className,
  as: Heading = 'h2',
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <p className={cn('eyebrow mb-4', inverted && 'text-[#8FD4C2]')}>{eyebrow}</p>
      )}
      <Heading
        className={cn(
          'section-title',
          inverted ? 'text-white' : 'text-ink',
          Heading === 'h1' && 'display-title',
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn('lead mt-5', inverted ? 'text-white/75' : 'text-muted')}>{description}</p>
      )}
    </div>
  );
}
