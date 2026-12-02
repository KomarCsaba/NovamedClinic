'use client';

import Link from 'next/link';
import { ArrowRight, CalendarDays, Clock3 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { formatCurrency, formatDuration } from '@/lib/format';
import type { Locale, Service } from '@/types';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  service: Service;
  locale: Locale;
  specialtyName: string;
  doctorCount: number;
  className?: string;
  withImage?: boolean;
}

export function ServiceCard({
  service,
  locale,
  specialtyName,
  doctorCount,
  className,
  withImage = false,
}: ServiceCardProps) {
  const t = useTranslations('services');
  const common = useTranslations('common');
  const href = `/${locale}/services/${service.slug}`;

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card',
        className,
      )}
    >
      {withImage && (
        <div
          className="h-40 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${service.image})` }}
          role="img"
          aria-label={service.imageAlt[locale]}
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-tint px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-primary">
            {specialtyName}
          </span>
          {service.diagnostics && (
            <span className="rounded-full bg-surface px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-muted">
              {t('diagnosticBadge')}
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.025em]">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {service.title[locale]}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.92rem] leading-6 text-muted">{service.description[locale]}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-6 text-sm">
          <span className="inline-flex items-center gap-1.5 text-muted">
            <Clock3 aria-hidden="true" className="h-4 w-4 text-primary/70" />
            {formatDuration(service.durationMinutes, locale)}
          </span>
          <span className="font-bold text-ink">{formatCurrency(service.price, locale)}</span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-line/70 pt-4">
          <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-muted">
            <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
            {doctorCount} {locale === 'hu' ? 'orvos' : 'physicians'}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[0.82rem] font-bold text-primary">
            {common('learnMore')}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
