import { expect, test } from '@playwright/test';

const locales = ['hu', 'en'] as const;

const pages = [
  { path: '', name: 'home' },
  { path: '/about', name: 'about' },
  { path: '/doctors', name: 'doctors' },
  { path: '/services', name: 'services' },
  { path: '/specialties', name: 'specialties' },
  { path: '/prices', name: 'prices' },
  { path: '/diagnostics', name: 'diagnostics' },
  { path: '/journal', name: 'journal' },
  { path: '/faq', name: 'faq' },
  { path: '/patient-information', name: 'patient-information' },
  { path: '/contact', name: 'contact' },
  { path: '/appointments', name: 'appointments' },
];

for (const locale of locales) {
  test.describe(`${locale} oldalak`, () => {
    for (const page of pages) {
      test(`${page.name} betöltődik és nem dob hibát`, async ({ page: tab }) => {
        const problems: string[] = [];
        tab.on('console', (message) => {
          if (message.type() === 'error') problems.push(`console: ${message.text()}`);
        });
        tab.on('pageerror', (error) => problems.push(`pageerror: ${error.message}`));

        const response = await tab.goto(`/${locale}${page.path}`);
        expect(response?.ok(), `${page.path} HTTP status`).toBe(true);
        await expect(tab.getByRole('main')).toBeVisible();
        await expect(tab.getByRole('heading', { level: 1 }).first()).toBeVisible();
        await tab.waitForLoadState('networkidle');
        expect(problems, `JS hibák a(z) ${page.path} oldalon`).toEqual([]);
      });
    }

    test('ismeretlen útvonal 404-et ad', async ({ page: tab }) => {
      const response = await tab.goto(`/${locale}/nem-letezo-oldal`);
      expect(response?.status()).toBe(404);
    });
  });
}
