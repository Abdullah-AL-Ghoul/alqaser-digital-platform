import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = [
  { path: '/ar/admin/students', locale: 'ar', direction: 'rtl', title: 'ملفات الطلاب' },
  { path: '/ar/admin/attendance', locale: 'ar', direction: 'rtl', title: 'إدارة الحضور والغياب' },
  { path: '/ar/admin/news', locale: 'ar', direction: 'rtl', title: 'إدارة الأخبار والإعلانات' },
  { path: '/ar/admin/content', locale: 'ar', direction: 'rtl', title: 'إدارة محتوى الموقع' },
  { path: '/ar/admin/reports', locale: 'ar', direction: 'rtl', title: 'التقارير والمؤشرات' },
  { path: '/ar/admin/staff', locale: 'ar', direction: 'rtl', title: 'الموظفون والصلاحيات' },
  { path: '/ar/admin/settings', locale: 'ar', direction: 'rtl', title: 'إعدادات المنصة' },
  { path: '/ar/admin/activity', locale: 'ar', direction: 'rtl', title: 'سجل النشاط' },
  { path: '/en/admin/students', locale: 'en', direction: 'ltr', title: 'Student Records' },
  { path: '/en/admin/attendance', locale: 'en', direction: 'ltr', title: 'Attendance Management' },
  { path: '/en/admin/news', locale: 'en', direction: 'ltr', title: 'News & Announcements' },
  { path: '/en/admin/content', locale: 'en', direction: 'ltr', title: 'Website Content Management' },
  { path: '/en/admin/reports', locale: 'en', direction: 'ltr', title: 'Reports & Metrics' },
  { path: '/en/admin/staff', locale: 'en', direction: 'ltr', title: 'Staff & Roles' },
  { path: '/en/admin/settings', locale: 'en', direction: 'ltr', title: 'Platform Settings' },
  { path: '/en/admin/activity', locale: 'en', direction: 'ltr', title: 'Activity Log' },
] as const;

test('all Admin management routes are localized, noindex, responsive, and axe-clean', async ({ page }) => {
  for (const item of ROUTES) {
    await page.setViewportSize({ width: 390, height: 844 });
    const response = await page.goto(item.path);
    expect(response?.status(), item.path).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', item.locale);
    await expect(page.locator('html')).toHaveAttribute('dir', item.direction);
    await expect(page.getByRole('heading', { level: 1, name: item.title })).toBeVisible();
    const activeLink = page.getByRole('navigation', { name: item.locale === 'ar' ? 'تنقل الإدارة' : 'Administration navigation' }).getByRole('link', { name: item.title === 'Student Records' || item.title === 'ملفات الطلاب' ? (item.locale === 'ar' ? 'الطلاب' : 'Students') : item.title === 'Attendance Management' || item.title === 'إدارة الحضور والغياب' ? (item.locale === 'ar' ? 'الحضور والغياب' : 'Attendance') : item.title === 'News & Announcements' || item.title === 'إدارة الأخبار والإعلانات' ? (item.locale === 'ar' ? 'الأخبار والإعلانات' : 'News & Announcements') : item.title === 'Website Content Management' || item.title === 'إدارة محتوى الموقع' ? (item.locale === 'ar' ? 'إدارة المحتوى' : 'Content Management') : item.title === 'Reports & Metrics' || item.title === 'التقارير والمؤشرات' ? (item.locale === 'ar' ? 'التقارير' : 'Reports') : item.title === 'Staff & Roles' || item.title === 'الموظفون والصلاحيات' ? (item.locale === 'ar' ? 'الموظفون والصلاحيات' : 'Staff & Roles') : item.title === 'Platform Settings' || item.title === 'إعدادات المنصة' ? (item.locale === 'ar' ? 'الإعدادات' : 'Settings') : (item.locale === 'ar' ? 'سجل النشاط' : 'Activity Log') });
    await expect(activeLink).toHaveAttribute('aria-current', 'page');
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
      audit.violations.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical'),
      `Serious/critical axe violations on ${item.path}`,
    ).toEqual([]);

    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `Horizontal overflow on ${item.path} at ${width}px`).toBe(false);
    }
  }
});

test('Admin student directory searches synthetic students and opens a single profile', async ({ page }) => {
  await page.goto('/ar/admin/students');
  await expect(page.getByText('Demo Student One')).toBeVisible();
  await expect(page.getByText('student.one@example.invalid')).toBeVisible();
  await page.getByLabel('البحث عن طالب').fill('Demo Student Two');
  await expect(page.getByText('Demo Student Two')).toBeVisible();
  await expect(page.getByText('Demo Student One')).toHaveCount(0);
  await page.getByRole('link', { name: 'عرض الملف' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'ملف الطالب الإداري' })).toBeVisible();
  await expect(page.getByText('student.two@example.invalid')).toBeVisible();
  await expect(page.getByRole('link', { name: 'العودة إلى قائمة الطلاب' })).toBeVisible();
});

test('Admin attendance filters and updates only in-memory demo status', async ({ page }) => {
  await page.goto('/ar/admin/attendance');
  await expect(page.getByText('Demo Student One')).toBeVisible();
  await page.getByLabel('تصفية حسب الطالب').selectOption('demo-student-001');
  await expect(page.getByText('Demo Student Two')).toHaveCount(0);
  await page.getByRole('button', { name: 'تسجيل غياب تجريبي' }).first().click();
  await expect(page.getByRole('status')).toContainText('تم تحديث السجل التجريبي');
  await page.getByLabel('التاريخ').selectOption('2026-12-16');
  await expect(page.getByText('لا توجد سجلات تطابق عوامل التصفية.')).toBeVisible();
});

test('Admin news can create, edit, and preview a demo-only announcement', async ({ page }) => {
  await page.goto('/ar/admin/news');
  await page.getByLabel('العنوان بالعربية').fill('عنوان خبر معاينة جديد');
  await page.getByLabel('العنوان بالإنجليزية').fill('New preview news title');
  await page.getByLabel('الملخص بالعربية').fill('هذا خبر تجريبي للمراجعة فقط.');
  await page.getByLabel('الملخص بالإنجليزية').fill('This is a demo announcement for review only.');
  await page.getByRole('button', { name: 'إنشاء مسودة تجريبية' }).click();
  await expect(page.getByRole('status')).toContainText('تم إنشاء مسودة تجريبية');
  await expect(page.getByRole('heading', { name: 'عنوان خبر معاينة جديد' })).toBeVisible();

  const draftCard = page.locator('article').filter({ hasText: 'عنوان خبر معاينة جديد' });
  await draftCard.getByRole('button', { name: 'تعديل الخبر التجريبي' }).click();
  await page.getByLabel('تعديل العنوان بالعربية').fill('عنوان الخبر بعد التعديل');
  await page.getByLabel('تعديل العنوان بالإنجليزية').fill('Edited preview news title');
  await page.getByLabel('تعديل الملخص بالعربية').fill('ملخص تم تحديثه للمعاينة فقط.');
  await page.getByLabel('تعديل الملخص بالإنجليزية').fill('Summary updated for preview only.');
  await page.getByRole('button', { name: 'حفظ التعديلات التجريبية' }).click();

  const editedCard = page.locator('article').filter({ hasText: 'عنوان الخبر بعد التعديل' });
  await expect(editedCard).toContainText('ملخص تم تحديثه للمعاينة فقط.');
  await expect(page.getByRole('status')).toContainText('تم تحديث الخبر التجريبي');

  await editedCard.getByRole('button', { name: 'نشر في المعاينة فقط' }).click();
  await expect(editedCard).toContainText('منشور في المعاينة فقط');
  await expect(editedCard).toContainText('بيانات تجريبية');
});

test('Admin content, reports, roles, settings, and activity avoid invented institutional data', async ({ page }) => {
  await page.goto('/ar/admin/content');
  await expect(page.getByText('لا يوجد حفظ أو نشر فعلي')).toBeVisible();

  await page.goto('/ar/admin/reports');
  await expect(page.getByText('لا توجد بيانات تقارير فعلية')).toBeVisible();
  await expect(page.getByText(/\d+%/)).toHaveCount(0);

  await page.goto('/ar/admin/staff');
  await expect(page.getByText('مصفوفة الأدوار والصلاحيات غير معدّة بعد')).toBeVisible();
  await expect(page.getByText('لا تمنح هذه الشاشة أي صلاحيات فعلية.')).toBeVisible();

  await page.goto('/ar/admin/settings');
  await page.getByLabel('واجهة مدمجة').check();
  await page.getByLabel('معاينة تنبيهات الواجهة').uncheck();
  await expect(page.getByText('تغييرات هذه الصفحة مؤقتة داخل الواجهة الحالية ولا تُحفظ.')).toBeVisible();
  await page.getByRole('button', { name: 'إعادة إعدادات المعاينة' }).click();
  await expect(page.getByLabel('واجهة مدمجة')).not.toBeChecked();

  await page.goto('/ar/admin/activity');
  await expect(page.getByText('لا يوجد سجل نشاط تجريبي')).toBeVisible();
});
