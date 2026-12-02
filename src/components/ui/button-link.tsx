import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'navy' | 'ghost';

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  withArrow?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

const variantMap: Record<ButtonVariant, string> = {
  primary: 'button-primary',
  secondary: 'button-secondary',
  navy: 'button-navy',
  ghost: 'button-ghost',
};

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className,
  withArrow = false,
  external = false,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(variantMap[variant], 'group', className);
  const content = (
    <>
      <span className="inline-flex items-center gap-2">{children}</span>
      {withArrow &&
        (external ? (
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        ) : (
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
          />
        ))}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
