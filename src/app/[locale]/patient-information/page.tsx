import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  CalendarClock,
  CreditCard,
  DoorOpen,
  FileCheck2,
  ShieldCheck,
  Accessibility,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react';
import { PageHero } from '@/components/ui/page-hero';
import { FAQAccordion } from '@/components/ui/accordion';
import { BookingCta } from '@/components/sections/booking-cta';
import { generalFaqs } from '@/content/faqs';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'patientInfo' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/patient-information',
  });
}

export default async function PatientInformationPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('patientInfo');
  const common = await getTranslations('common');
  const home = await getTranslations('home');
  const typedLocale = locale as Locale;

  const sections = [
    { id: 'booking', icon: CalendarClock, title: t('bookingTitle'), text: t('bookingText') },
    { id: 'visit', icon: DoorOpen, title: t('visitTitle'), text: t('visitText') },
    { id: 'change', icon: CalendarClock, title: t('changeTitle'), text: t('changeText') },
    { id: 'cancel', icon: CalendarClock, title: t('cancelTitle'), text: t('cancelText') },
    { id: 'payment', icon: CreditCard, title: t('paymentTitle'), text: t('paymentText') },
    { id: 'access', icon: Accessibility, title: t('accessTitle'), text: t('accessText') },
    { id: 'data', icon: ShieldCheck, title: t('dataTitle'), text: t('dataText') },
  ];

  const faqIds = [
    'booking-demo',
    'booking-change',
    'visit-arrive',
    'visit-bring',
    'payment-methods',
    'tests-prep',
    'access-site',
  ];
  const faqItems = generalFaqs
    .filter((faq) => faqIds.includes(faq.id))
    .map((faq) => ({
      id: faq.id,
      question: faq.question[typedLocale],
      answer: faq.answer[typedLocale],
    }));

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="light"
      />

      <section className="container-page py-10 sm:py-14">
        <div className="mb-10 flex items-start gap-4 rounded-3xl border border-[#B85C67]/20 bg-[#FBEEF0] p-5 sm:p-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#A83246]">
            <AlertTriangle aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-semibold text-[#7D2E3A]">{t('emergencyTitle')}</h2>
            <p className="mt-1 text-sm leading-6 text-[#7D2E3A]/85">{t('emergencyText')}</p>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-3xl border border-line bg-white p-5">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                {locale === 'hu' ? 'Tartalom' : 'Contents'}
              </p>
              <nav aria-label={locale === 'hu' ? 'Oldaltartalom' : 'Page contents'} className="mt-3">
                <ul className="space-y-1">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm text-ink/75 transition hover:bg-tint hover:text-primary"
                      >
                        <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
                        {section.title.replace('?', '')}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="#patient-faq"
                      className="flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm text-ink/75 transition hover:bg-tint hover:text-primary"
                    >
                      <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
                      {t('faqTitle')}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </aside>

          <div className="min-w-0">
            <div className="grid gap-5">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="scroll-mt-28 rounded-3xl border border-line/80 bg-white p-6 sm:p-8"
                  >
                    <div className="flex items-start gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-tint text-primary">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <h2 id={`${section.id}-title`} className="text-xl font-semibold tracking-[-0.02em]">
                          {section.title}
                        </h2>
                        <p className="mt-2 text-[0.98rem] leading-7 text-muted">{section.text}</p>
                        {section.id === 'booking' && (
                          <Link href={`/${locale}/appointments`} className="link-arrow mt-3">
                            {common('bookAppointment')}
                          </Link>
                        )}
                        {section.id === 'data' && (
                          <p className="mt-3 flex items-start gap-2 rounded-2xl bg-tint px-4 py-3 text-xs font-semibold leading-5 text-primary">
                            <FileCheck2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                            {locale === 'hu'
                              ? 'Ez a demonstrációs weboldal nem gyűjt, nem tárol és nem továbbít páciensadatot.'
                              : 'This demonstration website does not collect, store or transmit patient data.'}
                          </p>
                        )}
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>

            <section id="patient-faq" className="mt-14 scroll-mt-28">
              <p className="eyebrow mb-3">{t('faqTitle')}</p>
              <h2 className="section-title">{t('faqTitle')}</h2>
              <p className="mt-3 text-muted">{t('faqText')}</p>
              <FAQAccordion items={faqItems} className="mt-6" />
            </section>

            <div className="mt-8 rounded-3xl bg-surface p-6">
              <p className="text-sm leading-6 text-muted">
                {locale === 'hu'
                  ? 'A weboldal tartalma általános tájékoztatás. Valódi egészségügyi kérdés esetén mindig a kezelőorvos véleménye irányadó.'
                  : 'The content of this website is general information. For any real health concern, always follow the treating physician.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <BookingCta
        title={home('ctaTitle')}
        text={home('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={home('ctaSecondary')}
        secondaryHref={`/${locale}/contact`}
      />
    </>
  );
}
