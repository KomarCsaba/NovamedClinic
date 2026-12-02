import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { CalendarDays, ArrowDownRight, ShieldCheck, Sparkles } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button-link';
import { QuickFinder } from '@/components/booking/quick-finder';
import { getBookingCatalog } from '@/lib/booking-catalog';
import { doctors, services, specialties } from '@/content';
import type { Locale } from '@/types';

interface HeroSectionProps {
  locale: Locale;
}

export async function HeroSection({ locale }: HeroSectionProps) {
  const t = await getTranslations('home');
  const common = await getTranslations('common');
  const catalog = getBookingCatalog(locale);

  return (
    <section className="relative overflow-hidden bg-white pb-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-tint/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 hidden h-64 w-64 bg-dots-soft opacity-60 lg:block"
      />

      <div className="container-page relative grid items-center gap-12 pb-12 pt-10 sm:pt-14 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16 lg:pb-20 lg:pt-20">
        <div className="hero-enter min-w-0 max-w-2xl">
          <p className="inline-flex flex-wrap items-center gap-2.5 rounded-2xl border border-line bg-white px-3.5 py-2 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-primary shadow-sm sm:rounded-full">
            {/* A pont és a szöveg együtt marad, ha a jelvény mobilon több sorba törik. */}
            <span className="inline-flex min-w-0 items-baseline gap-2.5">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-green" />
              <span>{t('heroEyebrow')}</span>
            </span>
            <span className="rounded-full bg-surface px-2 py-0.5 text-[0.62rem] text-muted">
              {common('demoShort')}
            </span>
          </p>

          {/* Mobilon a hosszú szó a feliratban jelölt helyen (feltételes kötőjel) törhet,
              szélesebb kijelzőn egyben marad; nagy kijelzőn a méret a szélességgel arányos,
              hogy a szó a hasábban maradjon. */}
          <h1 className="mt-7 font-display text-[clamp(2.5rem,12.5vw,3.05rem)] font-semibold leading-[0.98] tracking-[-0.06em] [hyphens:manual] sm:text-[4rem] sm:[hyphens:none] lg:text-[clamp(3.2rem,5vw,4.2rem)]">
            {t('heroTitle')}
            <span className="mt-1 block text-primary">{t('heroTitleAccent')}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-muted sm:text-[1.2rem]">
            {t('heroText')}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`/${locale}/appointments`} withArrow>
              <CalendarDays aria-hidden="true" className="h-4 w-4" />
              {t('heroPrimary')}
            </ButtonLink>
            <ButtonLink href={`/${locale}/specialties`} variant="secondary">
              {t('heroSecondary')}
              <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>

          <p className="mt-5 flex items-start gap-2 text-[0.82rem] leading-5 text-muted">
            <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-green" />
            {t('heroNote')}
          </p>

          <dl className="mt-9 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5 border-t border-line/80 pt-6 sm:grid-cols-4">
            {[
              [String(specialties.length), t('statSpecialties')],
              [String(doctors.length), t('statDoctors')],
              [String(services.length), t('statServices')],
              ['4', t('statLanguages')],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block font-display text-[1.7rem] font-semibold leading-none tracking-[-0.04em] text-primary-strong">
                    {value}
                  </span>
                  <span className="mt-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-muted">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-enter relative mx-auto w-full max-w-[37rem] [animation-delay:120ms]">
          <div className="absolute -left-5 top-16 z-10 hidden rounded-2xl border border-line/70 bg-white/95 px-4 py-3 shadow-card sm:block">
            <p className="flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-primary">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-green" />
              {t('heroInfoTitle')}
            </p>
            <p className="mt-1 max-w-[13rem] text-xs leading-5 text-muted">{t('heroInfoText')}</p>
          </div>

          <div className="relative ml-auto aspect-[4/4.55] w-[92%] overflow-hidden rounded-[2.6rem] bg-surface shadow-float sm:w-[86%]">
            <Image
              src="/images/clinic/waiting-room.jpg"
              alt={
                locale === 'hu'
                  ? 'Világos, nyugodt klinikai váróterem kényelmes székekkel'
                  : 'Bright, calm clinic waiting area with comfortable chairs'
              }
              fill
              priority
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 45vw, 620px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#123647]/25 via-transparent to-transparent" aria-hidden="true" />
            <p className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.68rem] font-semibold text-primary-strong backdrop-blur-sm">
              {t('heroPhotoCaption')}
            </p>
          </div>

          <div className="absolute -bottom-4 left-0 z-10 w-[44%] overflow-hidden rounded-3xl border-[5px] border-white bg-surface shadow-card sm:-left-4 sm:w-[39%]">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/clinic/consultation.jpg"
                alt={
                  locale === 'hu'
                    ? 'Orvosi konzultáció részlete: kéz tablettel és sztetoszkóppal'
                    : 'Consultation detail: hands holding a tablet and stethoscope'
                }
                fill
                sizes="(max-width: 768px) 44vw, 240px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute -right-2 -top-5 z-10 grid h-24 w-24 place-items-center rounded-full border border-white bg-white/95 text-center shadow-card sm:h-28 sm:w-28">
            <span className="font-display text-[0.65rem] font-bold uppercase leading-4 tracking-[0.1em] text-muted">
              NOVAMED
              <br />
              <span className="text-primary">Clinic</span>
            </span>
          </div>
        </div>
      </div>

      <QuickFinder locale={locale} catalog={catalog} />
    </section>
  );
}
