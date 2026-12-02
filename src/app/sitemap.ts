import type { MetadataRoute } from 'next';
import { articles, doctors, services, specialties } from '@/content';
import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';

const staticPaths = [
  '',
  '/specialties',
  '/doctors',
  '/services',
  '/appointments',
  '/prices',
  '/diagnostics',
  '/about',
  '/patient-information',
  '/journal',
  '/faq',
  '/contact',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: path === '' ? 1 : 0.8,
      });
    }
    for (const specialty of specialties) {
      entries.push({
        url: `${siteConfig.url}/${locale}/specialties/${specialty.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
    for (const doctor of doctors) {
      entries.push({
        url: `${siteConfig.url}/${locale}/doctors/${doctor.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
    for (const service of services) {
      entries.push({
        url: `${siteConfig.url}/${locale}/services/${service.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
    for (const article of articles) {
      entries.push({
        url: `${siteConfig.url}/${locale}/journal/${article.slug}`,
        lastModified: new Date(article.publishedAt),
        changeFrequency: 'yearly',
        priority: 0.5,
      });
    }
  }

  return entries;
}
