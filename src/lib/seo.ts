import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import type { Locale } from '@/types';

export function buildLanguages(pathname: string): Record<string, string> {
  const cleanPath = pathname === '/' ? '' : pathname;
  return {
    hu: `${siteConfig.url}/hu${cleanPath}`,
    en: `${siteConfig.url}/en${cleanPath}`,
    'x-default': `${siteConfig.url}/hu${cleanPath}`,
  };
}

interface PageMetadataOptions {
  locale: Locale;
  title: string;
  description: string;
  pathname: string;
  image?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
}

/**
 * Oldalankénti metaadatok. A fiktív klinika miatt minden oldal noindex,
 * és nem generálunk orvosi szolgáltatóra utaló strukturált adatot.
 */
export function buildPageMetadata({
  locale,
  title,
  description,
  pathname,
  image = siteConfig.ogImage,
  type = 'website',
  publishedTime,
}: PageMetadataOptions): Metadata {
  const canonical = `${siteConfig.url}/${locale}${pathname === '/' ? '' : pathname}`;
  const alternateLocale = locale === 'hu' ? 'en_GB' : 'hu_HU';

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: buildLanguages(pathname),
    },
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: { index: false, follow: false, noimageindex: true },
    },
    openGraph: {
      type,
      url: canonical,
      siteName: siteConfig.name,
      title,
      description,
      locale: locale === 'hu' ? 'hu_HU' : 'en_GB',
      alternateLocale,
      images: [{ url: `${siteConfig.url}${image}`, width: 1200, height: 800, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteConfig.url}${image}`],
    },
  };
}
