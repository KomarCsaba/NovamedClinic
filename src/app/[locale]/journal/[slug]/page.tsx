import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock3, ExternalLink } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { ArticleCard } from '@/components/journal/article-card';
import { BookingCta } from '@/components/sections/booking-cta';
import { articleBySlug, articles, getRelatedArticles } from '@/content';
import { formatDate, getReadingTimeLabel } from '@/lib/format';
import { buildPageMetadata } from '@/lib/seo';
import type { ArticleCategory, Locale } from '@/types';

type Props = { params: Promise<{ locale: string; slug: string }> };

const categoryKeys: Record<ArticleCategory, string> = {
  'patient-care': 'categoryPatientCare',
  prevention: 'categoryPrevention',
  'digital-health': 'categoryDigitalHealth',
  'clinic-life': 'categoryClinicLife',
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = articleBySlug.get(slug);
  if (!article) return {};
  return buildPageMetadata({
    locale: locale as Locale,
    title: article.title[locale as Locale],
    description: article.excerpt[locale as Locale],
    pathname: `/journal/${slug}`,
    image: article.coverImage,
    type: 'article',
    publishedTime: article.publishedAt,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const article = articleBySlug.get(slug);
  if (!article) notFound();

  const typedLocale = locale as Locale;
  const t = await getTranslations('journal');
  const common = await getTranslations('common');
  const home = await getTranslations('home');
  const related = getRelatedArticles(article, 3);

  return (
    <>
      <section className="border-b border-line/60 bg-tint">
        <div className="container-page pb-12 pt-8 sm:pb-16 sm:pt-10">
          <Breadcrumbs
            locale={locale}
            label={common('breadcrumb')}
            items={[
              { label: t('eyebrow'), href: `/${locale}/journal` },
              { label: article.title[typedLocale] },
            ]}
            className="mb-8"
          />
          <div className="max-w-4xl">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-primary">
              {t(categoryKeys[article.category])}
            </p>
            <h1 className="section-title mt-4 max-w-4xl sm:text-5xl">{article.title[typedLocale]}</h1>
            <p className="lead mt-5 max-w-3xl">{article.excerpt[typedLocale]}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <CalendarDays aria-hidden="true" className="h-4 w-4 text-primary" />
                {formatDate(article.publishedAt, typedLocale)}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 aria-hidden="true" className="h-4 w-4 text-primary" />
                {getReadingTimeLabel(article.readingMinutes, typedLocale)}
              </span>
              <span className="rounded-full bg-white px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-muted">
                {common('demo')}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page py-10 sm:py-14">
        <div className="relative aspect-[16/8] overflow-hidden rounded-[2.25rem] bg-surface">
          <Image
            src={article.coverImage}
            alt={article.coverAlt[typedLocale]}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <article className="min-w-0">
            <div className="prose-novamed max-w-3xl">
              {article.sections.map((section, index) => (
                <section key={section.heading.hu} id={`section-${index + 1}`} className="scroll-mt-28">
                  <h2>{section.heading[typedLocale]}</h2>
                  {section.paragraphs[typedLocale].map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>

            <section aria-labelledby="article-sources" className="mt-12 rounded-3xl bg-surface p-6">
              <h2 id="article-sources" className="text-sm font-bold uppercase tracking-[0.12em] text-primary">
                {t('source')}
              </h2>
              <p className="mt-2 text-xs leading-5 text-muted">{t('sourceNote')}</p>
              <ul className="mt-4 space-y-2">
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/25 underline-offset-4 hover:text-primary-strong"
                    >
                      {source.label}
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      <span className="sr-only">({common('opensInNewTab')})</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <p className="mt-6 rounded-2xl border border-line bg-white p-5 text-xs leading-5 text-muted">
              {t('disclaimer')}
            </p>

            <Link href={`/${locale}/journal`} className="link-arrow mt-8">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              {t('backToJournal')}
            </Link>
          </article>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-3xl border border-line bg-white p-5">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                {locale === 'hu' ? 'Ebben a cikkben' : 'In this article'}
              </p>
              <nav aria-label={locale === 'hu' ? 'Cikktartalom' : 'Article contents'} className="mt-3">
                <ol className="space-y-2">
                  {article.sections.map((section, index) => (
                    <li key={section.heading.hu}>
                      <a
                        href={`#section-${index + 1}`}
                        className="flex gap-2.5 rounded-xl py-1.5 text-sm leading-5 text-ink/75 transition hover:text-primary"
                      >
                        <span className="font-display text-[0.68rem] font-bold text-primary/60">
                          0{index + 1}
                        </span>
                        {section.heading[typedLocale]}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
            <Link href={`/${locale}/appointments`} className="button-secondary mt-4 w-full">
              {common('bookAppointment')}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-y border-line/60 bg-surface py-14">
          <div className="container-page">
            <h2 className="section-title mb-6 text-2xl sm:text-3xl">{t('related')}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.id} article={item} locale={typedLocale} />
              ))}
            </div>
          </div>
        </section>
      )}

      <BookingCta
        title={home('ctaTitle')}
        text={home('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/specialties`}
      />
    </>
  );
}
