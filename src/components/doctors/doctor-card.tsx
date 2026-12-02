'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, Languages } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { languageByCode } from '@/content/languages';
import { getAvailabilityTags } from '@/lib/doctors';
import type { AvailabilityTag } from '@/content';
import type { Doctor, Locale } from '@/types';
import { cn } from '@/lib/utils';

interface DoctorCardProps {
  doctor: Doctor;
  locale: Locale;
  specialtyNames: string[];
  bookingHref: string;
  className?: string;
  priority?: boolean;
}

export function DoctorCard({
  doctor,
  locale,
  specialtyNames,
  bookingHref,
  className,
  priority = false,
}: DoctorCardProps) {
  const t = useTranslations('doctors');
  const common = useTranslations('common');
  const availabilityTags = getAvailabilityTags(doctor);
  const href = `/${locale}/doctors/${doctor.slug}`;

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-white transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card',
        className,
      )}
    >
      <div className="relative aspect-[4/4.5] overflow-hidden bg-surface">
        <Image
          src={doctor.portrait}
          alt={doctor.portraitAlt[locale]}
          fill
          priority={priority}
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 24vw"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-primary shadow-sm">
          {common('fictional')}
        </span>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#123647]/55 to-transparent" aria-hidden="true" />
        <p className="absolute bottom-3 left-4 right-4 text-[0.72rem] font-semibold text-white/90">
          {specialtyNames.join(' · ')}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.22rem] font-semibold tracking-[-0.025em]">
          <Link href={href} className="rounded transition hover:text-primary">
            {doctor.name}
          </Link>
        </h3>
        <p className="mt-1 text-[0.83rem] font-semibold text-primary">{doctor.title[locale]}</p>
        <p className="mt-3 line-clamp-2 text-[0.88rem] leading-5 text-muted">{doctor.shortBio[locale]}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {doctor.interests[locale].slice(0, 2).map((interest) => (
            <span
              key={interest}
              className="rounded-full bg-surface px-2.5 py-1 text-[0.68rem] font-semibold text-muted"
            >
              {interest}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.74rem] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Languages aria-hidden="true" className="h-3.5 w-3.5 text-primary/70" />
            {doctor.languages.map((code) => languageByCode[code].label[locale]).join(', ')}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line/70 pt-4">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center rounded-full px-1 text-[0.82rem] font-bold text-ink transition hover:text-primary"
          >
            {t('viewProfile')}
          </Link>
          <Link
            href={bookingHref}
            className="grid h-11 w-11 place-items-center rounded-full bg-tint text-primary transition hover:bg-primary hover:text-white"
            aria-label={`${t('bookWith')}: ${doctor.name}`}
          >
            <CalendarDays aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
        <AvailabilitySummary tags={availabilityTags} locale={locale} />
      </div>
    </article>
  );
}

function AvailabilitySummary({ tags, locale }: { tags: AvailabilityTag[]; locale: Locale }) {
  const labels: Record<AvailabilityTag, Record<Locale, string>> = {
    weekday: { hu: 'Hétköznap', en: 'Weekdays' },
    weekend: { hu: 'Hétvégén', en: 'Weekends' },
    evening: { hu: 'Esti órák', en: 'Evenings' },
  };
  if (!tags.length) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-2 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-green">
      {tags.map((tag) => (
        <span key={tag}>{labels[tag][locale]}</span>
      ))}
    </p>
  );
}
