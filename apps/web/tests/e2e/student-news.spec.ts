import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Student news shows only published, visibly demo-labelled news', async ({ page }) => {
  const cases = [
    { locale: 'ar', heading: 'آخر الأخبار والإعلانات', title: 'إعلان تجريبي للمعاينة', marker: 'خبر تجريبي' },
    { locale: 'en', heading: 'Latest News & Announcements', title: 'Demo announcement for preview', marker: 'Demo news' },
  ] as const;

  for (const item of cases) {
    await page.goto(`/${item.locale}/student/news`);
    await expect(page.getByRole('heading', { level: 1, name: item.heading })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: item.title })).toBeVisible();
    await expect(page.getByText(item.marker, { exact: true })).toBeVisible();
    await expect(page.getByRole('button')).toHaveCount(0);
    await expect(page.getByText(/not a real institutional announcement|لا يمثل إعلاناً حقيقياً/)).toBeVisible();

    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      audit.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical'),
    ).toEqual([]);
  }
});
