import { test, expect } from '@playwright/test';

test('registration demo creates a labelled in-memory request receipt and admin link @demo', async ({ page }) => {
  const externalRequests: string[] = [];
  page.on('request', (request) => {
    if (/wa\.me|\/api\/v1\/public\/registration-requests/i.test(request.url())) {
      externalRequests.push(request.url());
    }
  });

  await page.goto('/ar/join');
  await page.getByLabel(/الاسم الكامل/).fill('Demo Applicant');
  await page.getByLabel(/البريد الإلكتروني/).fill('demo.applicant@example.invalid');
  await page.getByLabel(/رقم الجوال/).fill('+970591234567');
  await page.getByLabel(/تفاصيل الطلب/).fill('Synthetic demo registration request.');
  await page.locator('#privacyAcknowledged').check();

  await page.getByRole('button', { name: 'إرسال الطلب', exact: true }).click();

  await expect(page.getByRole('status')).toContainText('محاكاة');
  await expect(page.getByText('DEMO-APP-0001', { exact: true })).toBeVisible();
  await expect(page.getByText('لم يُرسل إلى خادم فعلي')).toBeVisible();
  await expect(page.getByRole('link', { name: 'فتح صندوق طلبات الإدارة التجريبي' }))
    .toHaveAttribute('href', '/ar/admin/applications');

  expect(externalRequests).toEqual([]);
  const browserStorage = await page.evaluate(() => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
  }));
  expect(browserStorage.local).toEqual([]);
  expect(browserStorage.session).toEqual([]);
});
