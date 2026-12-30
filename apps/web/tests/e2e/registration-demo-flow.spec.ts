import { test, expect, type Page } from '@playwright/test';

async function readDemoReference(page: Page): Promise<string> {
  const referenceText = page.getByText(/DEMO-APP-[0-9]{4}/).first();
  await expect(referenceText).toBeVisible();
  const text = await referenceText.textContent();
  const reference = text?.match(/DEMO-APP-[0-9]{4}/)?.[0];
  if (!reference) throw new Error('The demo receipt did not expose an application reference.');
  return reference;
}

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
  const reference = await readDemoReference(page);
  await expect(page.getByText('هذا طلب تجريبي مؤقت في ذاكرة التطبيق فقط؛ لم يُرسل إلى خادم فعلي أو إلى فريق القصر، وستُمحى بياناته عند إعادة تحميل الصفحة.')).toBeVisible();
  const inboxLink = page.getByRole('link', { name: 'فتح صندوق طلبات الإدارة التجريبي' });
  await expect(inboxLink).toHaveAttribute('href', '/ar/admin/applications');
  await inboxLink.click();
  await expect(page.getByRole('heading', { level: 1, name: 'طلبات التسجيل' })).toBeVisible();
  const applicantCard = page.locator('main article').filter({ hasText: 'Demo Applicant' });
  await expect(applicantCard).toContainText(reference);

  expect(externalRequests).toEqual([]);
  const browserStorage = await page.evaluate(() => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
  }));
  expect(browserStorage.local).toEqual([]);
  expect(browserStorage.session).toEqual([]);
});
