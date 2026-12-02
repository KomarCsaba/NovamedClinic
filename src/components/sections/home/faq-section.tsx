import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { FAQAccordion } from '@/components/ui/accordion';
import { generalFaqs, homeFaqIds } from '@/content/faqs';
import type { Locale } from '@/types';

export async function FAQSection({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  const common = await getTranslations('common');
  const items = homeFaqIds
    .map((id) => generalFaqs.find((faq) => faq.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .map((item) => ({
      id: item.id,
      question: item.question[locale],
      answer: item.answer[locale],
    }));

  return (
    <section className="border-y border-line/60 bg-surface py-20 sm:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <p className="eyebrow mb-4">{t('faqEyebrow')}</p>
          <h2 className="section-title max-w-md">{t('faqTitle')}</h2>
          <p className="lead mt-5 max-w-md">{t('faqText')}</p>
          <Link href={`/${locale}/faq`} className="link-arrow mt-6">
            {t('faqCta')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <div className="mt-9 rounded-3xl bg-white p-6">
            <p className="text-[0.72rem] font-bold uppercase tracking-[0.14em] text-muted">
              {common('emergency')}
            </p>
            <p className="mt-2 text-sm leading-6 text-muted">
              {locale === 'hu'
                ? 'Életveszély esetén ne a weboldalra várjon: hívja a 112-t.'
                : 'In a life-threatening situation, do not wait for a website: call 112.'}
            </p>
          </div>
        </div>
        <FAQAccordion items={items} defaultValue={items[0]?.id} />
      </div>
    </section>
  );
}
