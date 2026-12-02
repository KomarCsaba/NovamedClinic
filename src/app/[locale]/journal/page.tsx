import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/ui/page-hero';
import { ArticleCard } from '@/components/journal/article-card';
import { JournalGrid } from '@/components/journal/journal-grid';
import { BookingCta } from '@/components/sections/booking-cta';
import { articles, getFeaturedArticles } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'journal' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/journal',
    image: articles[0]?.coverImage,
  });
}

export default async function JournalPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('journal');
  const home = await getTranslations('home');
  const typedLocale = locale as Locale;
  const featured = getFeaturedArticles()[0] ?? articles[0];

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="tint"
      >
        <p className="max-w-2xl rounded-2xl border border-primary/10 bg-white/80 px-4 py-3 text-xs leading-5 text-muted">
          {t('disclaimer')}
        </p>
      </PageHero>

      <section className="container-page py-14 sm:py-20">
        {featured && (
          <div className="mb-16">
            <ArticleCard article={featured} locale={typedLocale} featured />
          </div>
        )}
        <JournalGrid articles={articles} locale={typedLocale} />
      </section>

      <BookingCta
        title={home('ctaTitle')}
        text={home('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/specialties`}
        tone="sand"
      />
    </>
  );
}
