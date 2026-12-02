import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHero } from '@/components/ui/page-hero';
import { FAQAccordion } from '@/components/ui/accordion';
import { BookingCta } from '@/components/sections/booking-cta';
import { ButtonLink } from '@/components/ui/button-link';
import { faqCategories, generalFaqs, type FAQCategory } from '@/content/faqs';
import { buildPageMetadata } from '@/lib/seo';
import type { Locale } from '@/types';

type Props = { params: Promise<{ locale: string }> };

const categoryOrder: FAQCategory[] = ['booking', 'visit', 'payment', 'tests', 'accessibility'];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faq' });
  return buildPageMetadata({
    locale: locale as Locale,
    title: t('eyebrow'),
    description: t('text'),
    pathname: '/faq',
  });
}

export default async function FAQPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('faq');
  const home = await getTranslations('home');
  const typedLocale = locale as Locale;

  return (
    <>
      <PageHero
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('text')}
        tone="tint"
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`/${locale}/appointments`} withArrow>
            {t('bookingCta')}
          </ButtonLink>
          <ButtonLink href={`/${locale}/contact`} variant="secondary">
            {t('contactCta')}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-3xl border border-line bg-white p-5">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted">
                {locale === 'hu' ? 'Témakörök' : 'Topics'}
              </p>
              <nav aria-label={locale === 'hu' ? 'GYIK témakörök' : 'FAQ topics'} className="mt-3">
                <ul className="space-y-1">
                  {categoryOrder.map((category) => (
                    <li key={category}>
                      <a
                        href={`#${category}`}
                        className="flex min-h-10 items-center rounded-xl px-2 text-sm text-ink/75 transition hover:bg-tint hover:text-primary"
                      >
                        {faqCategories[category][typedLocale]}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <div className="min-w-0 space-y-12">
            {categoryOrder.map((category) => {
              const items = generalFaqs
                .filter((faq) => faq.category === category)
                .map((faq) => ({
                  id: faq.id,
                  question: faq.question[typedLocale],
                  answer: faq.answer[typedLocale],
                }));
              if (items.length === 0) return null;
              return (
                <section key={category} id={category} aria-labelledby={`${category}-title`} className="scroll-mt-28">
                  <p className="eyebrow mb-3">{faqCategories[category][typedLocale]}</p>
                  <h2 id={`${category}-title`} className="section-title text-2xl sm:text-3xl">
                    {faqCategories[category][typedLocale]}
                  </h2>
                  <FAQAccordion items={items} className="mt-5" />
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <BookingCta
        title={home('ctaTitle')}
        text={home('ctaText')}
        primaryLabel={home('ctaButton')}
        primaryHref={`/${locale}/appointments`}
        secondaryLabel={t('contactCta')}
        secondaryHref={`/${locale}/contact`}
      />
    </>
  );
}
