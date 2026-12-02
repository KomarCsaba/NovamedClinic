// Képernyőképeket készít a fő oldalakhoz asztali és mobil nézetben.
// Előfeltétel: a production build fut (npm run build && npm run start).
// Futtatás: npm run screenshots  (opcionális: BASE_URL=http://localhost:3100)
import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const outDir = path.join('screenshots');
fs.mkdirSync(outDir, { recursive: true });

const routes = [
  { path: '/hu', name: 'home' },
  { path: '/hu/about', name: 'about' },
  { path: '/hu/doctors', name: 'doctors' },
  { path: '/hu/services', name: 'services' },
  { path: '/hu/specialties', name: 'specialties' },
  { path: '/hu/prices', name: 'prices' },
  { path: '/hu/diagnostics', name: 'diagnostics' },
  { path: '/hu/journal', name: 'journal' },
  { path: '/hu/faq', name: 'faq' },
  { path: '/hu/patient-information', name: 'patient-information' },
  { path: '/hu/contact', name: 'contact' },
  { path: '/hu/appointments', name: 'appointments' },
  { path: '/en', name: 'home-en' },
  { path: '/en/doctors', name: 'doctors-en' },
  { path: '/en/services', name: 'services-en' },
];

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const browser = await chromium.launch();
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 2,
      locale: 'hu-HU',
      timezoneId: 'Europe/Budapest',
    });
    const page = await context.newPage();
    for (const route of routes) {
      const response = await page.goto(`${baseURL}${route.path}`, {
        waitUntil: 'networkidle',
        timeout: 60_000,
      });
      if (!response?.ok()) {
        console.warn(`Kihagyva (HTTP ${response?.status()}): ${route.path}`);
        continue;
      }
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(400);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(300);
      const file = path.join(outDir, `${route.name}-${viewport.name}.png`);
      await page.screenshot({ path: file, fullPage: true });
      console.log(`Kész: ${file}`);
    }
    await context.close();
  }
} finally {
  await browser.close();
}
console.log(`Képernyőképek mentve ide: ${path.resolve(outDir)}`);
