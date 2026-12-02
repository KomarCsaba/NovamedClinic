import { expect, test } from '@playwright/test';

test.describe('navigáció és nyelvváltás', () => {
  test('a fő navigáció elvisz az orvosok oldalára', async ({ page }) => {
    await page.goto('/hu');
    await page.getByRole('navigation', { name: 'Fő navigáció' }).getByRole('link', { name: 'Orvosaink' }).click();
    await expect(page).toHaveURL(/\/hu\/doctors$/);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('a "Továbbiak" menü megnyílik és navigál', async ({ page }) => {
    await page.goto('/hu');
    const nav = page.getByRole('navigation', { name: 'Fő navigáció' });
    await nav.getByRole('button', { name: 'Továbbiak' }).click();
    await nav.getByRole('link', { name: 'GYIK' }).click();
    await expect(page).toHaveURL(/\/hu\/faq$/);
  });

  test('a nyelvváltó angolra vált és megőrzi az utat', async ({ page }) => {
    await page.goto('/hu/doctors');
    await page.getByRole('group', { name: 'Nyelv' }).getByRole('link', { name: 'en' }).click();
    await expect(page).toHaveURL(/\/en\/doctors$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('az angol oldalon is működik a navigáció', async ({ page }) => {
    await page.goto('/en');
    await page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: 'Our doctors' })
      .click();
    await expect(page).toHaveURL(/\/en\/doctors$/);
  });
});
