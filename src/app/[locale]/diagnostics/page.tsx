import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, FlaskConical, HeartPulse, ScanLine, Sparkles } from 'lucide-react';
import { PageHero } from '@/components/ui/page-hero';
import { ServiceCard } from '@/components/services/service-card';
import { BookingCta } from '@/components/sections/booking-cta';
import { ButtonLink } from '@/components/ui/button-link';
import { getDiagnosticServices, getSpecialty } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'diagnostics' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/diagnostics',
    image: '/images/clinic/ultrasound.jpg',
  });
}

export default async function DiagnosticsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('diagnostics');
  const common = await getTranslations('common');
  const home = await getTranslations('home');
  const typedLocale = locale as Locale;
  const diagnosticServices = getDiagnosticServices();

  const categories = [
    { icon: ScanLine, title: t('ultrasoundTitle'), text: t('ultrasoundText') },
    { icon: HeartPulse, title: t('cardiologyTitle'), text: t('cardiologyText') },
    { icon: FlaskConical, title: t('labTitle'), text: t('labText') },
    { icon: Sparkles, title: t('otherTitle'), text: t('otherText') },
  ];

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="navy"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/${locale}/appointments`} variant="navy" withArrow>
            {t('cta')}
          </ButtonLink>
          <ButtonLink
            href={`/${locale}/prices`}
            variant="ghost"
            className="!text-white hover:!bg-white/10"
          >
            {home('ctaSecondary')}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-page py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <div>
            <div className="grid gap-6 sm:grid-cols-2">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <div
                    key={category.title}
                    className={index === 0 ? 'rounded-3xl bg-tint p-6 sm:row-span-2' : 'rounded-3xl border border-line p-6'}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-primary shadow-sm">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h2 className="mt-4 text-lg font-semibold tracking-[-0.02em]">{category.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-muted">{category.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/4.7] overflow-hidden rounded-[2.5rem] bg-surface">
              <Image
                src="/images/clinic/ultrasound.jpg"
                alt={
                  typedLocale === 'hu'
                    ? 'Ultrahangos vizsgálat előkészítése modern klinikán'
                    : 'Preparing an ultrasound examination in a modern clinic'
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 max-w-[14rem] rounded-2xl bg-white p-4 shadow-float">
              <p className="text-[0.66rem] font-bold uppercase tracking-[0.12em] text-primary">
                {common('demo')}
              </p>
              <p className="mt-1.5 text-xs leading-5 text-muted">{t('note')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line/60 bg-surface py-16 sm:py-20">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="eyebrow mb-3">{t('servicesTitle')}</p>
              <h2 className="section-title">{t('servicesTitle')}</h2>
              <p className="mt-4 text-muted">{t('servicesText')}</p>
            </div>
            <ButtonLink href={`/${locale}/services`} variant="secondary" withArrow>
              {common('viewAll')}
            </ButtonLink>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {diagnosticServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                locale={typedLocale}
                specialtyName={getSpecialty(service.specialtyId)?.name[typedLocale] ?? ''}
                doctorCount={service.doctorIds.length}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow mb-3 justify-center">{t('eyebrow')}</p>
          <h2 className="section-title">{t('processTitle')}</h2>
        </div>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [t('processOne'), t('processOneText')],
            [t('processTwo'), t('processTwoText')],
            [t('processThree'), t('processThreeText')],
            [t('processFour'), t('processFourText')],
          ].map(([title, text], index) => (
            <li key={title} className="relative border-t border-line pt-5">
              <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-primary/25">
                0{index + 1}
              </span>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">{text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 flex items-start gap-3 rounded-2xl bg-tint px-5 py-4 text-sm leading-6 text-primary">
          <ArrowRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
          {t('note')}
        </p>
      </section>

      <BookingCta
        title={home('ctaTitle')}
        text={home('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/prices`}
      />
    </>
  );
}
