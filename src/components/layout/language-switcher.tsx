'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface LanguageSwitcherProps {
  locale: 'hu' | 'en';
  className?: string;
  compact?: boolean;
}

export function switchLocaleInPath(pathname: string, nextLocale: 'hu' | 'en'): string {
  const parts = pathname.split('/');
  if (parts[1] === 'hu' || parts[1] === 'en') {
    parts[1] = nextLocale;
    return parts.join('/') || `/${nextLocale}`;
  }
  return `/${nextLocale}${pathname === '/' ? '' : pathname}`;
}

export function LanguageSwitcher({ locale, className, compact = false }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const t = useTranslations('common');

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-surface p-1',
        compact && 'border-white/15 bg-white/10',
        className,
      )}
      role="group"
      aria-label={t('language')}
    >
      {(['hu', 'en'] as const).map((code) => {
        const active = locale === code;
        return (
          <Link
            key={code}
            href={switchLocaleInPath(pathname, code)}
            lang={code}
            hrefLang={code}
            aria-current={active ? 'true' : undefined}
            className={cn(
              'grid min-h-9 min-w-10 place-items-center rounded-full px-2.5 text-[0.72rem] font-bold uppercase tracking-[0.08em] transition',
              active
                ? compact
                  ? 'bg-white text-primary-strong'
                  : 'bg-white text-primary-strong shadow-[0_2px_6px_rgba(18,54,71,0.12)]'
                : compact
                  ? 'text-white/70 hover:text-white'
                  : 'text-muted hover:text-primary',
            )}
          >
            {code}
          </Link>
        );
      })}
    </div>
  );
}
