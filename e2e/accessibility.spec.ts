import { expect, test } from '@playwright/test';
import { AxeBuilder } from '@axe-core/playwright';

const pages = ['/', '/doctors', '/services', '/appointments', '/contact', '/prices'];

for (const path of pages) {
  test(`akadálymentességi ellenőrzés: ${path}`, async ({ page }) => {
    await page.goto(`/hu${path}`);
    await page.waitForLoadState('networkidle');
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    );
    expect(
      serious.map((violation) => `${violation.id}: ${violation.help}`),
      'komoly vagy kritikus akadálymentességi hibák',
    ).toEqual([]);
  });
}
