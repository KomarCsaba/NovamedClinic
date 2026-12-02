'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { formatDate, getReadingTimeLabel } from '@/lib/format';
import type { Article, ArticleCategory, Locale } from '@/types';

const categoryKeys: Record<ArticleCategory, string> = {
  'patient-care': 'categoryPatientCare',
  prevention: 'categoryPrevention',
  'digital-health': 'categoryDigitalHealth',
  'clinic-life': 'categoryClinicLife',
};

export function useArticleCategoryLabel() {
  const t = useTranslations('journal');
  return (category: ArticleCategory) => t(categoryKeys[category]);
}

interface ArticleCardProps {
  article: Article;
  locale: Locale;
  featured?: boolean;
}

export function ArticleCard({ article, locale, featured = false }: ArticleCardProps) {
  const t = useTranslations('journal');
  const common = useTranslations('common');
  const categoryLabel = useArticleCategoryLabel();
  const href = `/${locale}/journal/${article.slug}`;

  if (featured) {
    return (
      <article className="group grid overflow-hidden rounded-[2.25rem] border border-line bg-white shadow-card lg:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[24rem]">
          <Image
            src={article.coverImage}
            alt={article.coverAlt[locale]}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-primary">
            {t('featured')}
          </span>
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-9">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-primary">
            {categoryLabel(article.category)}
          </p>
          <h2 className="mt-3 font-display text-[1.8rem] font-semibold leading-[1.12] tracking-[-0.04em] sm:text-[2.15rem]">
            <Link href={href} className="transition hover:text-primary">
              {article.title[locale]}
            </Link>
          </h2>
          <p className="mt-4 text-[0.96rem] leading-7 text-muted">{article.excerpt[locale]}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.74rem] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
              {formatDate(article.publishedAt, locale)}
            </span>
            <span>{getReadingTimeLabel(article.readingMinutes, locale)}</span>
          </div>
          <Link href={href} className="link-arrow mt-5">
            {common('readMore')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line/80 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <div className="relative aspect-[16/9] overflow-hidden bg-surface">
        <Image
          src={article.coverImage}
          alt={article.coverAlt[locale]}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-primary">
          {categoryLabel(article.category)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.68rem] text-muted">
          <span>{formatDate(article.publishedAt, locale)}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-line" />
          <span>{getReadingTimeLabel(article.readingMinutes, locale)}</span>
        </div>
        <h3 className="mt-2 text-[1.15rem] font-semibold leading-snug tracking-[-0.025em]">
          <Link href={href} className="transition hover:text-primary">
            {article.title[locale]}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{article.excerpt[locale]}</p>
        <Link href={href} className="link-arrow mt-auto pt-5">
          {common('readMore')}
          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
