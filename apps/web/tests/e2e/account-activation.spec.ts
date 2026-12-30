import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('activation route defaults to a clear placeholder and displays non-valid states', async ({ page }) => {
  await page.goto('/ar/activate');
  await expect(page.getByRole('heading', { name: 'لا يوجد رابط تفعيل فعلي' })).toBeVisible();
  await expect(page.getByText(/لا تقبل رموزًا حقيقية/)).toBeVisible();
  await expect(page.getByLabel('كلمة المرور الجديدة')).toHaveCount(0);

  const cases = [
    { state: 'expired', title: 'انتهت صلاحية الرابط (مثال)' },
    { state: 'invalid', title: 'الرابط غير صالح (مثال)' },
    { state: 'used', title: 'تم استخدام الرابط (مثال)' },
  ] as const;
  for (const item of cases) {
    await page.goto(`/ar/activate?demoState=${item.state}`);
    await expect(page.getByRole('heading', { name: item.title })).toBeVisible();
    await expect(page.getByLabel('كلمة المرور الجديدة')).toHaveCount(0);
  }
});

test('valid activation demo validates locally, clears fields, and has no network or persistence side effects', async ({ page, context }) => {
  await page.goto('/en/activate?demoState=valid');
  await expect(page.getByRole('heading', { name: 'Demo link preview' })).toBeVisible();

  const sideEffects: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'fetch' || request.resourceType() === 'xhr') {
      sideEffects.push(request.url());
    }
  });
  const cookiesBefore = await context.cookies();

  const password = page.getByLabel('New password');
  const confirmation = page.getByLabel('Confirm password');
  const submit = page.getByRole('button', { name: 'Preview password setup' });

  await password.fill('short');
  await confirmation.fill('short');
  await submit.click();
  await expect(page.getByText('The password must contain at least 10 characters.')).toBeVisible();

  await password.fill('correct-demo-password');
  await confirmation.fill('different-demo-password');
  await submit.click();
  await expect(page.getByText('The passwords do not match.')).toBeVisible();

  await password.fill('correct-demo-password');
  await confirmation.fill('correct-demo-password');
  await submit.click();

  await expect(page.locator('main').getByRole('status')).toContainText('No account was created');
  await expect(password).toHaveValue('');
  await expect(confirmation).toHaveValue('');
  expect(sideEffects).toEqual([]);
  expect(await context.cookies()).toEqual(cookiesBefore);

  const storage = await page.evaluate(() => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
    cookie: document.cookie,
  }));
  expect(storage.local).toEqual([]);
  expect(storage.session).toEqual([]);
  expect(storage.cookie).toBe('');
});

test('activation pages are noindex, use localized direction, and remain mobile-width safe', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ['/ar/activate?demoState=valid', '/en/activate?demoState=expired']) {
    await page.goto(route);
    const locale = route.startsWith('/ar') ? 'ar' : 'en';
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('html')).toHaveAttribute('dir', locale === 'ar' ? 'rtl' : 'ltr');
    const robots = (await page.locator('meta[name="robots"]').getAttribute('content')) ?? '';
    expect(robots).toContain('noindex');
    expect(robots).toContain('nofollow');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow, `Horizontal overflow on ${route}`).toBe(false);
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      audit.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical'),
    ).toEqual([]);
  }
});
