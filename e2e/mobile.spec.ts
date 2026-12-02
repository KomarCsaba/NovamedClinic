import { expect, test } from '@playwright/test';

test.describe('mobil nézet', () => {
  test('a hamburger menü megnyílik és navigál', async ({ page }) => {
    await page.goto('/hu');
    await page.getByRole('button', { name: 'Menü' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await dialog.getByRole('link', { name: 'Orvosaink' }).click();
    await expect(page).toHaveURL(/\/hu\/doctors$/);
  });

  test('a mobil menü nyelvváltója működik', async ({ page }) => {
    await page.goto('/hu/prices');
    await page.getByRole('button', { name: 'Menü' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('link', { name: 'en', exact: true }).click();
    await expect(page).toHaveURL(/\/en\/prices$/);
  });

  test('a fő oldalak mobilon is renderelődnek', async ({ page }) => {
    for (const path of ['', '/doctors', '/services', '/appointments', '/contact']) {
      const response = await page.goto(`/hu${path}`);
      expect(response?.ok(), path).toBe(true);
      await expect(page.getByRole('main')).toBeVisible();
    }
  });
});
