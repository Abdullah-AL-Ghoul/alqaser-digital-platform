import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function readDemoReference(page: Page): Promise<string> {
  const referenceText = page.getByText(/DEMO-APP-[0-9]{4}/).first();
  await expect(referenceText).toBeVisible();
  const text = await referenceText.textContent();
  const reference = text?.match(/DEMO-APP-[0-9]{4}/)?.[0];
  if (!reference) {
    throw new Error('The demo receipt did not expose an application reference.');
  }
  return reference;
}

test('localized Admin applications route renders an honest empty inbox', async ({ page }) => {
  for (const item of [
    {
      locale: 'ar',
      title: 'طلبات التسجيل',
      emptyTitle: 'لا توجد طلبات حالياً',
      searchLabel: 'البحث في الطلبات',
      language: 'ar',
      direction: 'rtl',
    },
    {
      locale: 'en',
      title: 'Registration Requests',
      emptyTitle: 'No applications yet',
      searchLabel: 'Search applications',
      language: 'en',
      direction: 'ltr',
    },
  ] as const) {
    await page.goto(`/${item.locale}/admin/applications`);
    await expect(page.locator('html')).toHaveAttribute('lang', item.language);
    await expect(page.locator('html')).toHaveAttribute('dir', item.direction);
    await expect(page.getByRole('heading', { level: 1, name: item.title })).toBeVisible();
    await expect(page.getByRole('heading', { name: item.emptyTitle })).toBeVisible();
    await expect(page.getByLabel(item.searchLabel)).toBeVisible();
    await expect(page.getByRole('status')).toContainText(
      item.locale === 'ar' ? 'بيئة تجريبية' : 'Demo environment',
    );
    const robots = (await page.locator('meta[name="robots"]').getAttribute('content')) ?? '';
    expect(robots).toContain('noindex');
    expect(robots).toContain('nofollow');
    const audit = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      audit.violations.filter((item) => item.impact === 'serious' || item.impact === 'critical'),
      `Serious/critical accessibility violations on /${item.locale}/admin/applications`,
    ).toEqual([]);
    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `Horizontal overflow at ${width}px for ${item.locale}`).toBe(false);
    }
  }
});

test('Admin applications supports search and status filter for shared demo records @demo', async ({ page }) => {
  await page.goto('/ar/join');

  const fillAndSubmit = async (name: string, email: string): Promise<string> => {
    await page.getByLabel(/الاسم الكامل/).fill(name);
    await page.getByLabel(/البريد الإلكتروني/).fill(email);
    await page.getByLabel(/رقم الجوال/).fill('+970591234567');
    await page.getByLabel(/تفاصيل الطلب/).fill('Synthetic application fixture.');
    await page.locator('#privacyAcknowledged').check();
    await page.getByRole('button', { name: 'إرسال الطلب', exact: true }).click();
    return readDemoReference(page);
  };

  await page.goto('/ar/join');
  const alphaReference = await fillAndSubmit('Demo Applicant Alpha', 'alpha@example.invalid');
  await page.getByRole('button', { name: 'إرسال طلب آخر', exact: true }).click();
  const betaReference = await fillAndSubmit('Demo Applicant Beta', 'beta@example.invalid');
  await page.getByRole('link', { name: 'فتح صندوق طلبات الإدارة التجريبي' }).click();
  const alphaCard = page.locator('main article').filter({ hasText: 'Demo Applicant Alpha' });
  const betaCard = page.locator('main article').filter({ hasText: 'Demo Applicant Beta' });
  await expect(alphaCard).toContainText(alphaReference);
  await expect(betaCard).toContainText(betaReference);

  const search = page.getByLabel('البحث في الطلبات');
  await search.fill('Alpha');
  await expect(page.getByText('Demo Applicant Alpha')).toBeVisible();
  await expect(page.getByText('Demo Applicant Beta')).toHaveCount(0);

  await search.fill('no-matching-applicant');
  await expect(page.getByText('لا توجد طلبات تطابق البحث الحالي.')).toBeVisible();
});

test('application approval updates only demo state and opens a not-sent email preview @demo', async ({ page }) => {
  const sentRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/email') || request.url().startsWith('mailto:') || request.url().includes('/api/v1')) sentRequests.push(request.url());
  });
  await page.goto('/ar/join');
  await page.getByLabel(/الاسم الكامل/).fill('Demo Approval Applicant');
  await page.getByLabel(/البريد الإلكتروني/).fill('approved@example.invalid');
  await page.getByLabel(/رقم الجوال/).fill('+970591234567');
  await page.getByLabel(/تفاصيل الطلب/).fill('Synthetic request for approval preview.');
  await page.locator('#privacyAcknowledged').check();
  await page.getByRole('button', { name: 'إرسال الطلب', exact: true }).click();

  const approvalReference = await readDemoReference(page);
  await page.getByRole('link', { name: 'فتح صندوق طلبات الإدارة التجريبي' }).click();
  const approvalCard = page.locator('main article').filter({ hasText: 'Demo Approval Applicant' });
  await expect(approvalCard).toContainText(approvalReference);
  await approvalCard.getByRole('link', { name: 'عرض التفاصيل' }).click();

  await expect(page.getByRole('heading', { level: 1, name: 'تفاصيل الطلب' })).toBeVisible();
  await page.getByText('approved@example.invalid').waitFor();
  await page.getByRole('button', { name: 'طلب معلومات إضافية' }).click();
  await expect(page.getByRole('heading', { name: 'تأكيد القرار' })).toBeVisible();
  await page.getByRole('button', { name: 'تأكيد القرار' }).click();
  await expect(page.getByText('بحاجة إلى معلومات')).toBeVisible();
  await page.getByRole('link', { name: 'العودة إلى صندوق الطلبات' }).click();
  await page.getByLabel('تصفية الحالة').selectOption('NEEDS_INFO');
  await expect(page.getByText('Demo Approval Applicant')).toBeVisible();
  await page.locator('main article').filter({ hasText: 'Demo Approval Applicant' }).getByRole('link', { name: 'عرض التفاصيل' }).click();

  await page.getByRole('button', { name: 'قبول الطلب' }).click();
  await expect(page.getByRole('heading', { name: 'تأكيد القرار' })).toBeVisible();
  await page.getByRole('button', { name: 'تأكيد القرار' }).click();

  await expect(page.getByRole('heading', { name: 'معاينة رسالة القبول' })).toBeVisible();
  await expect(page.getByRole('region').getByText('approved@example.invalid', { exact: true })).toBeVisible();
  await expect(page.getByText('معاينة فقط — لم يتم الإرسال')).toBeVisible();
  await expect(page.getByText('/ar/activate?demoState=valid', { exact: true })).toBeVisible();

  expect(sentRequests).toEqual([]);
});


test('partner inquiries remain distinct from student registration requests @demo', async ({ page }) => {
  await page.goto('/ar/join');
  await page.getByRole('radio', { name: /طلب شراكة أو تعاون/ }).check();
  await page.getByLabel(/الاسم الكامل/).fill('Demo Partner Inquiry');
  await page.getByLabel(/البريد الإلكتروني/).fill('partner@example.invalid');
  await page.getByLabel(/رقم الجوال/).fill('+970591234567');
  await page.getByLabel(/تفاصيل الطلب/).fill('Synthetic partnership inquiry for the demo flow.');
  await page.locator('#privacyAcknowledged').check();
  await page.getByRole('button', { name: 'إرسال الطلب', exact: true }).click();

  const partnerReference = await readDemoReference(page);
  await page.getByRole('link', { name: 'فتح صندوق طلبات الإدارة التجريبي' }).click();

  const partnerCard = page.locator('main article').filter({ hasText: 'Demo Partner Inquiry' });
  await expect(partnerCard).toContainText(partnerReference);
  await expect(partnerCard).toContainText('طلب شراكة أو تعاون');
  await expect(partnerCard).not.toContainText('طلب التحاق طالب');
  await expect(partnerCard).toContainText('partner@example.invalid');
});

test('Admin rejection changes only the demo status and does not show an acceptance email @demo', async ({ page }) => {
  await page.goto('/ar/join');
  await page.getByLabel(/الاسم الكامل/).fill('Demo Rejected Applicant');
  await page.getByLabel(/البريد الإلكتروني/).fill('rejected@example.invalid');
  await page.getByLabel(/رقم الجوال/).fill('+970591234567');
  await page.getByLabel(/تفاصيل الطلب/).fill('Synthetic request for rejection-state verification.');
  await page.locator('#privacyAcknowledged').check();
  await page.getByRole('button', { name: 'إرسال الطلب', exact: true }).click();

  await page.getByRole('link', { name: 'فتح صندوق طلبات الإدارة التجريبي' }).click();
  await page.getByRole('link', { name: 'عرض التفاصيل' }).click();
  await page.getByRole('button', { name: 'رفض الطلب' }).click();
  await expect(page.getByRole('heading', { name: 'تأكيد القرار' })).toBeVisible();
  await page.getByRole('button', { name: 'تأكيد القرار' }).click();

  await expect(page.getByText('مرفوض تجريبياً')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'معاينة رسالة القبول' })).toHaveCount(0);
});

test('demo application data resets after a full reload instead of persisting in browser storage @demo', async ({ page }) => {
  await page.goto('/ar/join');
  await page.getByLabel(/الاسم الكامل/).fill('Demo Reload Applicant');
  await page.getByLabel(/البريد الإلكتروني/).fill('reload@example.invalid');
  await page.getByLabel(/رقم الجوال/).fill('+970591234567');
  await page.getByLabel(/تفاصيل الطلب/).fill('Synthetic request used to verify memory-only behavior.');
  await page.locator('#privacyAcknowledged').check();
  await page.getByRole('button', { name: 'إرسال الطلب', exact: true }).click();
  const reloadReference = await readDemoReference(page);

  await page.getByRole('link', { name: 'فتح صندوق طلبات الإدارة التجريبي' }).click();
  const reloadCard = page.locator('main article').filter({ hasText: 'Demo Reload Applicant' });
  await expect(reloadCard).toContainText(reloadReference);
  await page.reload();

  await expect(page.getByRole('heading', { name: 'لا توجد طلبات حالياً' })).toBeVisible();
  await expect(page.getByText('Demo Reload Applicant')).toHaveCount(0);
  const storage = await page.evaluate(() => ({
    local: Object.keys(localStorage),
    session: Object.keys(sessionStorage),
  }));
  expect(storage.local).toEqual([]);
  expect(storage.session).toEqual([]);
});
