import { expect, test } from '@playwright/test';

test.describe('demonstrációs foglalási folyamat', () => {
  test('végig lehet vinni a teljes foglalást', async ({ page }) => {
    await page.goto('/hu/appointments');
    await expect(page.getByRole('heading', { name: 'Válasszon szakterületet' })).toBeVisible();

    // 1. lépés: szakterület
    await page.locator('fieldset').first().getByRole('button').first().click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();

    // 2. lépés: vizsgálat
    await expect(page.getByRole('heading', { name: 'Válasszon vizsgálatot' })).toBeVisible();
    await page.locator('fieldset').first().getByRole('button').first().click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();

    // 3. lépés: orvos – bármely elérhető
    await expect(page.getByRole('heading', { name: 'Válasszon orvost' })).toBeVisible();
    await page.getByRole('button', { name: /Bármely elérhető orvos/ }).click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();

    // 4. lépés: dátum és időpont
    await expect(page.getByRole('heading', { name: 'Válasszon dátumot és időpontot' })).toBeVisible();
    const calendar = page.getByRole('group', { name: 'Időpontfoglalási naptár' });
    await calendar.getByRole('button', { disabled: false }).first().click();
    const slot = page.getByRole('button', { name: /^\d{2}:\d{2}/ }).first();
    await expect(slot).toBeVisible();
    await slot.click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();

    // 5. lépés: adatok – mintaadatokkal
    await expect(page.getByRole('heading', { name: 'Demonstrációs adatok' })).toBeVisible();
    await page.getByRole('button', { name: 'Mintaadatok kitöltése' }).click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();

    // 6. lépés: összesítés és jóváhagyás
    await expect(page.getByRole('heading', { name: /Foglalás/ })).toBeVisible();
    await page.getByRole('button', { name: 'Foglalás jóváhagyása' }).click();

    // 7. lépés: visszaigazolás
    await expect(
      page.getByRole('heading', { name: 'A demonstráció sikeres.' }).last(),
    ).toBeVisible();
    await expect(page.getByText(/NM-DEMO-/)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Új demonstrációs foglalás' })).toBeVisible();
  });

  test('az űrlap validációt kér érvénytelen adatoknál', async ({ page }) => {
    await page.goto('/hu/appointments');
    await page.locator('fieldset').first().getByRole('button').first().click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();
    await page.locator('fieldset').first().getByRole('button').first().click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();
    await page.getByRole('button', { name: /Bármely elérhető orvos/ }).click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();
    const calendar = page.getByRole('group', { name: 'Időpontfoglalási naptár' });
    await calendar.getByRole('button', { disabled: false }).first().click();
    const slot = page.getByRole('button', { name: /^\d{2}:\d{2}/ }).first();
    await slot.click();
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();

    // Üres űrlap beküldése hibaüzeneteket ad
    await page.getByRole('button', { name: 'Tovább', exact: true }).click();
    await expect(page.locator('[role="alert"]').first()).toBeVisible();
  });
});
