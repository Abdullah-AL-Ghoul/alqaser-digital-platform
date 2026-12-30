import { test, expect } from '@playwright/test';
import path from 'node:path';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SCREENSHOT_DIR = path.resolve(__dirname, '../../../../reports/screenshots');
const PREFIX = process.env.SCREENSHOT_PREFIX ? `${process.env.SCREENSHOT_PREFIX}-` : '';

const SHOTS = [
  { name: 'home-ar-desktop', route: '/ar', width: 1440, height: 900, fullPage: true },
  { name: 'home-ar-mobile', route: '/ar', width: 390, height: 844, fullPage: true },
  { name: 'home-en-desktop', route: '/en', width: 1440, height: 900, fullPage: true },
  { name: 'home-en-mobile', route: '/en', width: 390, height: 844, fullPage: true },
  { name: 'about-ar-desktop', route: '/ar/about', width: 1440, height: 900, fullPage: true },
  { name: 'programs-ar-desktop', route: '/ar/programs', width: 1440, height: 900, fullPage: true },
  { name: 'news-ar-desktop', route: '/ar/news', width: 1440, height: 900, fullPage: true },
  { name: 'partners-ar-desktop', route: '/ar/partners', width: 1440, height: 900, fullPage: true },
  { name: 'gallery-ar-desktop', route: '/ar/gallery', width: 1440, height: 900, fullPage: true },
  { name: 'gallery-ar-mobile', route: '/ar/gallery', width: 390, height: 844, fullPage: true },
  { name: 'join-ar-desktop', route: '/ar/join', width: 1440, height: 900, fullPage: true },
  { name: 'contact-ar-desktop', route: '/ar/contact', width: 1440, height: 900, fullPage: true },
];

test('capture real browser screenshots across locales and viewports', async ({ page }) => {
  test.setTimeout(120_000);
  await mkdir(SCREENSHOT_DIR, { recursive: true });
  for (const shot of SHOTS) {
    await page.setViewportSize({ width: shot.width, height: shot.height });
    await page.goto(shot.route, { waitUntil: 'domcontentloaded' });
    await page.locator('h1').first().waitFor({ state: 'visible' });
    // Step-scroll instantaneously to trigger lazy next/image downloads & reveal observers, then decode all images.
    await page.evaluate(async () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        (el as HTMLElement).dataset.reveal = 'visible';
      });
      const step = Math.max(window.innerHeight * 0.75, 400);
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior });
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      const imgs = Array.from(document.querySelectorAll('img'));
      imgs.forEach((img) => {
        img.loading = 'eager';
      });
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? img.decode().catch(() => undefined)
            : new Promise((resolve) => {
                img.addEventListener('load', () => resolve(undefined), { once: true });
                img.addEventListener('error', () => resolve(undefined), { once: true });
              }),
        ),
      );
      await new Promise((r) => setTimeout(r, 300));
    });
    const outPath = path.join(SCREENSHOT_DIR, `${PREFIX}${shot.name}.png`);
    await page.screenshot({ path: outPath, fullPage: shot.fullPage });
    expect(outPath).toContain('.png');
  }

});
