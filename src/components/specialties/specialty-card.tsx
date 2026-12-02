'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SpecialtyIcon } from '@/components/ui/specialty-icon';
import type { Locale, Specialty } from '@/types';
import { cn } from '@/lib/utils';

interface SpecialtyCardProps {
  specialty: Specialty;
  locale: Locale;
  serviceCount: number;
  doctorCount: number;
  className?: string;
  featured?: boolean;
}

export function SpecialtyCard({
  specialty,
  locale,
  serviceCount,
  doctorCount,
  className,
  featured = false,
}: SpecialtyCardProps) {
  const t = useTranslations('specialties');
  const href = `/${locale}/specialties/${specialty.slug}`;

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card sm:p-7',
        featured && 'lg:p-8',
        className,
      )}
      style={{ borderTopColor: specialty.accent }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-70 transition-transform duration-500 group-hover:scale-110"
        style={{ background: specialty.softAccent }}
      />
      <div className="relative">
        <span
          className="icon-tile mb-6"
          style={{ backgroundColor: specialty.softAccent, color: specialty.accent }}
        >
          <SpecialtyIcon name={specialty.icon} className="h-6 w-6" />
        </span>
        <h3 className={cn('text-[1.35rem] font-semibold tracking-[-0.03em]', featured && 'sm:text-2xl')}>
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {specialty.name[locale]}
          </Link>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-6 text-muted">{specialty.shortDescription[locale]}</p>
      </div>

      <div className="relative mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-7 text-[0.8rem] font-semibold text-muted">
        <span>{t('servicesCount', { count: serviceCount })}</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line" />
        <span>{t('doctorsCount', { count: doctorCount })}</span>
      </div>

      <div className="relative mt-4 flex items-center justify-between border-t border-line/70 pt-4">
        <span className="text-[0.82rem] font-bold text-primary">{t('detailEyebrow')}</span>
        <span
          className="grid h-9 w-9 place-items-center rounded-full transition group-hover:translate-x-1"
          style={{ backgroundColor: specialty.softAccent, color: specialty.accent }}
        >
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </div>
    </article>
  );
}
