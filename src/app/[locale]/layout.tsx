import type { Metadata, Viewport } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { buildLanguages } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { MotionProvider } from '@/components/providers/motion-provider';
import type { Locale } from '@/types';
import '../globals.css';
import '../fonts.css';

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#176B87',
  colorScheme: 'light',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: t('defaultTitle'),
      template: `%s | ${siteConfig.name}`,
    },
    description: t('defaultDescription'),
    applicationName: siteConfig.name,
    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: buildLanguages('/'),
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
    openGraph: {
      type: 'website',
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      title: t('defaultTitle'),
      description: t('defaultDescription'),
      locale: locale === 'hu' ? 'hu_HU' : 'en_GB',
      images: [{ url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 800, alt: siteConfig.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('defaultTitle'),
      description: t('defaultDescription'),
      images: [`${siteConfig.url}${siteConfig.ogImage}`],
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations('common');

  return (
    <html lang={locale} className="bg-background">
      <head>
        <link
          rel="preload"
          href="/fonts/manrope-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/plus-jakarta-sans-latin.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <NextIntlClientProvider messages={messages} timeZone="Europe/Budapest">
          <MotionProvider>
            <a className="skip-link" href="#main-content">
              {t('skipToContent')}
            </a>
            <SiteHeader locale={locale as Locale} />
            <main id="main-content" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <SiteFooter locale={locale as Locale} />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
