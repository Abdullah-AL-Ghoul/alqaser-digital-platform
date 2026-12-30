import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Student profile displays one synthetic current profile and no directory records', async ({ page }) => {
  const cases = [
    { locale: 'ar', title: 'ملفي الشخصي', marker: 'بيئة تجريبية' },
    { locale: 'en', title: 'My Profile', marker: 'Demo environment' },
  ] as const;

  for (const item of cases) {
    await page.goto(`/${item.locale}/student/profile`);
    await expect(page.getByRole('heading', { level: 1, name: item.title })).toBeVisible();
    await expect(page.getByText('Demo Student One', { exact: true })).toBeVisible();
    await expect(page.getByText('student.one@example.invalid', { exact: true })).toBeVisible();
    await expect(page.getByText('Demo Student Two', { exact: true })).toHaveCount(0);
    await expect(page.getByText('student.two@example.invalid', { exact: true })).toHaveCount(0);
    await expect(page.getByRole('status')).toContainText(item.marker);

    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      audit.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical'),
    ).toEqual([]);
  }
});

test('Student attendance lists only the current student records and avoids policy scoring', async ({ page }) => {
  await page.goto('/ar/student/attendance');
  await expect(page.getByRole('heading', { level: 1, name: 'سجل الحضور والغياب' })).toBeVisible();
  await expect(page.locator('main article')).toHaveCount(2);
  await expect(page.getByText('2026-12-16')).toHaveCount(0);
  await expect(page.getByText('Demo Student Two')).toHaveCount(0);
  await expect(page.getByText(/%/)).toHaveCount(0);
  await expect(page.getByText('حاضر')).toBeVisible();
  await expect(page.getByText('غائب')).toBeVisible();
});

test('Student profile and attendance remain readable without horizontal overflow on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ['/ar/student/profile', '/en/student/profile', '/ar/student/attendance', '/en/student/attendance']) {
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow, `Horizontal overflow on ${route}`).toBe(false);
  }
});
