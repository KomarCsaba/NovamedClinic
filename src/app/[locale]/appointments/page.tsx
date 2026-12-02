import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/ui/page-hero';
import { BookingFlow } from '@/components/booking/booking-flow';
import { getBookingCatalog } from '@/lib/booking-catalog';
import { resolveBookingParams } from '@/lib/booking';
import { buildPageMetadata } from '@/lib/seo';
import type { BookingSearchParams, Locale } from '@/types';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'booking' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/appointments',
  });
}

function first(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export default async function AppointmentsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const query = await searchParams;
  const t = await getTranslations('booking');
  const typedLocale = locale as Locale;
  const now = new Date();

  const search: BookingSearchParams = {
    specialty: first(query.specialty),
    service: first(query.service),
    doctor: first(query.doctor),
    date: first(query.date),
    time: first(query.time),
  };
  const resolution = resolveBookingParams(search, now);
  const catalog = getBookingCatalog(typedLocale);

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="tint"
      >
        <p className="flex max-w-2xl items-start gap-2.5 rounded-2xl border border-primary/15 bg-white/80 px-4 py-3 text-xs leading-5 text-muted">
          <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-green" />
          {t('demoNotice')}
        </p>
      </PageHero>

      <section className="container-page py-10 sm:py-14">
        <BookingFlow
          locale={typedLocale}
          catalog={catalog}
          initialSelection={resolution.selection}
          initialStep={resolution.step}
          notices={resolution.notices}
          nowIso={now.toISOString()}
        />
      </section>
    </>
  );
}
