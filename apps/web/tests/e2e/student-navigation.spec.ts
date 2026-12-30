import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Student navigation contains only the four approved destinations in both locales', async ({ page }) => {
  const cases = [
    { locale: 'ar', direction: 'rtl', labels: ['نظرة عامة', 'ملفي الشخصي', 'الحضور والغياب', 'آخر الأخبار'] },
    { locale: 'en', direction: 'ltr', labels: ['Overview', 'My Profile', 'Attendance', 'Latest News'] },
  ] as const;

  for (const item of cases) {
    await page.goto(`/${item.locale}/student`);
    await expect(page.locator('html')).toHaveAttribute('lang', item.locale);
    await expect(page.locator('html')).toHaveAttribute('dir', item.direction);
    await expect(page.getByRole('status')).toContainText(
      item.locale === 'ar' ? 'بيئة تجريبية' : 'Demo environment',
    );

    const nav = page.getByRole('navigation', {
      name: item.locale === 'ar' ? 'تنقل الطالب' : 'Student navigation',
    });
    await expect(nav.getByRole('link')).toHaveCount(4);
    for (const label of item.labels) {
      await expect(nav.getByRole('link', { name: label, exact: true })).toBeVisible();
    }

    const hrefs = await nav.getByRole('link').evaluateAll((links) =>
      links.map((link) => (link as HTMLAnchorElement).getAttribute('href')),
    );
    expect(hrefs).toEqual([
      `/${item.locale}/student`,
      `/${item.locale}/student/profile`,
      `/${item.locale}/student/attendance`,
      `/${item.locale}/student/news`,
    ]);

    for (const forbidden of [
      'Courses', 'Lessons', 'Materials', 'Assignments', 'Quizzes', 'Grades',
      'Certificates', 'الدورات', 'الدروس', 'المواد التعليمية', 'الواجبات',
      'الاختبارات', 'العلامات', 'الشهادات',
    ]) {
      await expect(page.getByText(forbidden, { exact: false })).toHaveCount(0);
    }

    const robots = (await page.locator('meta[name="robots"]').getAttribute('content')) ?? '';
    expect(robots).toContain('noindex');
    expect(robots).toContain('nofollow');

    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      audit.violations.filter((item) => item.impact === 'serious' || item.impact === 'critical'),
      `Serious/critical accessibility violations on /${item.locale}/student`,
    ).toEqual([]);
  }
});

test('Student navigation marks the current page accurately', async ({ page }) => {
  await page.goto('/en/student/profile');
  await expect(page.getByRole('link', { name: 'My Profile', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('link', { name: 'Overview', exact: true })).not.toHaveAttribute('aria-current', 'page');
});
