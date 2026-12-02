import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Accessibility, Bus, Car, Clock3, Mail, MapPin, Phone, ShieldAlert } from 'lucide-react';
import { PageHero } from '@/components/ui/page-hero';
import { ContactForm } from '@/components/forms/contact-form';
import { ButtonLink } from '@/components/ui/button-link';
import { clinicLocation } from '@/content/clinic';
import { specialties } from '@/content';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'contact' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/contact',
    image: '/images/clinic/reception.jpg',
  });
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');
  const common = await getTranslations('common');
  const typedLocale = locale as Locale;

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="tint"
      >
        <p className="flex max-w-2xl items-start gap-2.5 rounded-2xl border border-primary/15 bg-white/80 px-4 py-3 text-xs leading-5 text-muted">
          <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          {t('demoAddress')}
        </p>
      </PageHero>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-line bg-white p-5">
                <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                  <MapPin aria-hidden="true" className="h-4 w-4 text-primary" />
                  {t('locationTitle')}
                </p>
                <p className="mt-3 font-semibold text-ink">{clinicLocation.name[typedLocale]}</p>
                <p className="mt-1 text-sm leading-6 text-muted">{clinicLocation.district[typedLocale]}</p>
                <p className="mt-3 text-xs leading-5 text-muted">{clinicLocation.addressNote[typedLocale]}</p>
              </div>

              <div className="rounded-3xl border border-line bg-white p-5">
                <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                  <Clock3 aria-hidden="true" className="h-4 w-4 text-primary" />
                  {t('hoursTitle')}
                </p>
                <dl className="mt-3 space-y-2 text-sm">
                  {clinicLocation.hours.map((entry) => (
                    <div key={entry.days.hu} className="flex items-center justify-between gap-3">
                      <dt className="text-muted">{entry.days[typedLocale]}</dt>
                      <dd className="font-semibold text-ink">{entry.hours[typedLocale]}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-3xl bg-navy p-5 text-white sm:col-span-2">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white/55">
                      {t('phoneTitle')} · {t('emailTitle')}
                    </p>
                    <a
                      href={`tel:${clinicLocation.phone.replace(/\s/g, '')}`}
                      className="mt-2 flex min-h-10 items-center gap-2 font-semibold text-white hover:text-[#A9DCEB]"
                    >
                      <Phone aria-hidden="true" className="h-4 w-4 text-[#8FD4C2]" />
                      {clinicLocation.phone}
                    </a>
                    <a
                      href={`mailto:${clinicLocation.email}`}
                      className="flex min-h-10 items-center gap-2 text-sm text-white/75 hover:text-white"
                    >
                      <Mail aria-hidden="true" className="h-4 w-4 text-[#8FD4C2]" />
                      {clinicLocation.email}
                    </a>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-white/70">
                    {common('demo')}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-[2rem] border border-line bg-white p-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                    <Bus aria-hidden="true" className="h-4 w-4 text-primary" />
                    {t('transportTitle')}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                    {clinicLocation.transport[typedLocale].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                    <Car aria-hidden="true" className="h-4 w-4 text-primary" />
                    {t('parkingTitle')}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">{clinicLocation.parking[typedLocale]}</p>
                  <p className="mt-4 flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-muted">
                    <Accessibility aria-hidden="true" className="h-4 w-4 text-primary" />
                    {t('accessTitle')}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">{clinicLocation.accessibility[typedLocale]}</p>
                </div>
              </div>

              <div className="relative mt-6 overflow-hidden rounded-2xl bg-tint p-5">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-grid-soft opacity-50"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.12em] text-primary">
                      {locale === 'hu' ? 'Fiktív városi elhelyezkedés' : 'Fictional urban location'}
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-primary-strong">
                      Budapest XI. kerület
                    </p>
                    <p className="mt-1 text-xs text-muted">
                      {locale === 'hu' ? 'Duna-parti klinikai negyed' : 'Riverside medical quarter'}
                    </p>
                  </div>
                  <MapPin aria-hidden="true" className="h-8 w-8 text-primary" />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <p className="eyebrow mb-3">{t('relatedTitle')}</p>
              <h2 className="text-xl font-semibold">{t('relatedTitle')}</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {specialties.slice(0, 6).map((specialty) => (
                  <Link
                    key={specialty.id}
                    href={`/${locale}/specialties/${specialty.slug}`}
                    className="rounded-full border border-line bg-white px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-primary/30 hover:bg-tint hover:text-primary"
                  >
                    {specialty.name[typedLocale]}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div>
            <ContactForm locale={typedLocale} />
            <div className="mt-6 rounded-3xl bg-surface p-5">
              <h2 className="text-lg font-semibold">{t('bookingTitle')}</h2>
              <p className="mt-1.5 text-sm leading-6 text-muted">{t('bookingText')}</p>
              <ButtonLink href={`/${locale}/appointments`} className="mt-4" withArrow>
                {t('book')}
              </ButtonLink>
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-[#B85C67]/20 bg-[#FBEEF0] p-4 text-xs leading-5 text-[#7D2E3A]">
              <ShieldAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
              {t('emergency')}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
