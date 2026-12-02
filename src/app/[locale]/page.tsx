import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HeroSection } from '@/components/sections/home/hero-section';
import { ApproachSection } from '@/components/sections/home/approach-section';
import { SpecialtiesSection } from '@/components/sections/home/specialties-section';
import { WhySection } from '@/components/sections/home/why-section';
import { FeaturedDoctorsSection } from '@/components/sections/home/featured-doctors-section';
import { DiagnosticsSection } from '@/components/sections/home/diagnostics-section';
import { ProcessSection } from '@/components/sections/home/process-section';
import { FAQSection } from '@/components/sections/home/faq-section';
import { BookingCta } from '@/components/sections/booking-cta';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('defaultTitle'),
    description: t('defaultDescription'),
    pathname: '/',
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');
  const typedLocale = locale as Locale;

  return (
    <>
      <HeroSection locale={typedLocale} />
      <ApproachSection locale={typedLocale} />
      <SpecialtiesSection locale={typedLocale} />
      <WhySection locale={typedLocale} />
      <FeaturedDoctorsSection locale={typedLocale} />
      <DiagnosticsSection locale={typedLocale} />
      <ProcessSection locale={typedLocale} />
      <FAQSection locale={typedLocale} />
      <BookingCta
        title={t('ctaTitle')}
        text={t('ctaText')}
        primaryLabel={t('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={t('ctaSecondary')}
        secondaryHref={`/${locale}/prices`}
      />
    </>
  );
}
