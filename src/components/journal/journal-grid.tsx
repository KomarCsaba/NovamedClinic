'use client';

import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ArticleCard, useArticleCategoryLabel } from '@/components/journal/article-card';
import { EmptyState } from '@/components/ui/empty-state';
import type { Article, ArticleCategory, Locale } from '@/types';

const categories: ArticleCategory[] = ['patient-care', 'prevention', 'digital-health', 'clinic-life'];

interface JournalGridProps {
  articles: Article[];
  locale: Locale;
}

export function JournalGrid({ articles, locale }: JournalGridProps) {
  const t = useTranslations('journal');
  const categoryLabel = useArticleCategoryLabel();
  const [category, setCategory] = useState<'all' | ArticleCategory>('all');

  const filtered = useMemo(
    () => (category === 'all' ? articles : articles.filter((article) => article.category === category)),
    [articles, category],
  );

  return (
    <div>
      <div className="hide-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          type="button"
          onClick={() => setCategory('all')}
          aria-pressed={category === 'all'}
          className={
            category === 'all'
              ? 'min-h-11 shrink-0 rounded-full bg-primary px-4 text-sm font-bold text-white'
              : 'min-h-11 shrink-0 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:bg-tint'
          }
        >
          {t('all')}
        </button>
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={
              category === item
                ? 'min-h-11 shrink-0 rounded-full bg-primary px-4 text-sm font-bold text-white'
                : 'min-h-11 shrink-0 rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition hover:bg-tint'
            }
          >
            {categoryLabel(item)}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {filtered.length} {locale === 'hu' ? 'cikk' : 'articles'}
      </p>
      {filtered.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title={t('noResults')}
            description={locale === 'hu' ? 'Válasszon másik kategóriát.' : 'Choose another category.'}
            action={
              <button type="button" onClick={() => setCategory('all')} className="button-secondary">
                {t('all')}
              </button>
            }
          />
        </div>
      ) : (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.id} article={article} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
