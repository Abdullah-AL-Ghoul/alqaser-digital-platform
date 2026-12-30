import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const CASES = [
  {
    route: '/ar/admin',
    locale: 'ar',
    direction: 'rtl',
    title: 'لوحة الإدارة',
    demoLabel: 'بيئة تجريبية',
    badgeLabel: 'نظرة عامة تجريبية',
  },
  {
    route: '/en/admin',
    locale: 'en',
    direction: 'ltr',
    title: 'Administration',
    demoLabel: 'Demo environment',
    badgeLabel: 'Demo overview',
  },
  {
    route: '/ar/student',
    locale: 'ar',
    direction: 'rtl',
    title: 'ملف الطالب',
    demoLabel: 'بيئة تجريبية',
    badgeLabel: 'ملخص الملف الشخصي',
  },
  {
    route: '/en/student',
    locale: 'en',
    direction: 'ltr',
    title: 'Student Profile',
    demoLabel: 'Demo environment',
    badgeLabel: 'Profile overview',
  },
] as const;

for (const item of CASES) {
  test(`shared platform UI is semantic, localized, and accessible at ${item.route}`, async ({ page }) => {
    const response = await page.goto(item.route, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);

    await expect(page.locator('html')).toHaveAttribute('lang', item.locale);
    await expect(page.locator('html')).toHaveAttribute('dir', item.direction);

    const demoBanner = page.getByRole('status');
    await expect(demoBanner).toBeVisible();
    await expect(demoBanner).toContainText(item.demoLabel);

    const main = page.getByRole('main');
    await expect(main).toHaveCount(1);
    await expect(main.getByRole('heading', { level: 1, name: item.title })).toBeVisible();

    await expect(main.getByText(item.badgeLabel, { exact: true })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    );
    expect(
      serious,
      `Serious/critical accessibility violations on ${item.route}: ${JSON.stringify(serious, null, 2)}`,
    ).toEqual([]);
  });
}
