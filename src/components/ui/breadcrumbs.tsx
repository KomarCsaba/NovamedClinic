import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  locale: string;
  label: string;
  className?: string;
}

export function Breadcrumbs({ items, locale, label, className }: BreadcrumbsProps) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <li>
          <Link
            href={`/${locale}`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full transition hover:bg-surface hover:text-primary"
            aria-label={label}
          >
            <Home aria-hidden="true" className="h-4 w-4" />
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-muted/50" />
              {isLast || !item.href ? (
                <span aria-current={isLast ? 'page' : undefined} className="font-semibold text-ink">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="rounded py-2 transition hover:text-primary hover:underline hover:underline-offset-4"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
