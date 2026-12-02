import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/ui/page-hero';
import { PriceList } from '@/components/pricing/price-list';
import { BookingCta } from '@/components/sections/booking-cta';
import { services, specialties } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'prices' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/prices',
  });
}

export default async function PricesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('prices');
  const home = await getTranslations('home');
  const typedLocale = locale as Locale;

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="light"
      >
        <p className="inline-flex items-center gap-2 rounded-full bg-tint px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] text-primary">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green" />
          {t('disclaimer')}
        </p>
      </PageHero>

      <section className="container-page py-12 sm:py-16">
        <PriceList
          services={services}
          specialties={specialties.map((specialty) => ({
            id: specialty.id,
            name: specialty.name[typedLocale],
          }))}
          locale={typedLocale}
        />
      </section>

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
