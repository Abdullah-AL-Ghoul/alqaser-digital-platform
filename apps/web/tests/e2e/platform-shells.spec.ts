import { test, expect } from '@playwright/test';

const LOCALES = [
  {
    locale: 'ar',
    direction: 'rtl',
    adminTitle: 'لوحة الإدارة',
    studentTitle: 'ملف الطالب',
    adminNavigation: [
      'نظرة عامة',
      'طلبات التسجيل',
      'الطلاب',
      'الحضور والغياب',
      'الأخبار والإعلانات',
      'إدارة المحتوى',
      'التقارير',
      'الموظفون والصلاحيات',
      'الإعدادات',
    ],
    studentNavigation: ['نظرة عامة', 'ملفي الشخصي', 'الحضور والغياب', 'آخر الأخبار'],
    publicLink: 'عن القصر',
  },
  {
    locale: 'en',
    direction: 'ltr',
    adminTitle: 'Administration',
    studentTitle: 'Student Profile',
    adminNavigation: [
      'Overview',
      'Registration Requests',
      'Students',
      'Attendance',
      'News & Announcements',
      'Content Management',
      'Reports',
      'Staff & Roles',
      'Settings',
    ],
    studentNavigation: ['Overview', 'My Profile', 'Attendance', 'Latest News'],
    publicLink: 'About',
  },
] as const;

for (const config of LOCALES) {
  test(`/${config.locale}/admin renders an isolated localized admin shell`, async ({ page }) => {
    const response = await page.goto(`/${config.locale}/admin`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', config.locale);
    await expect(page.locator('html')).toHaveAttribute('dir', config.direction);
    await expect(page.getByRole('heading', { level: 1, name: config.adminTitle })).toBeVisible();
    await expect(page.getByRole('navigation', { name: config.locale === 'ar' ? 'تنقل الإدارة' : 'Administration navigation' })).toBeVisible();
    for (const label of config.adminNavigation) {
      await expect(page.getByRole('link', { name: label, exact: true })).toBeVisible();
    }
    await expect(page.getByRole('link', { name: config.publicLink, exact: true })).toHaveCount(0);
    await expect(page.locator('main')).toHaveCount(1);
    const robots = (await page.locator('meta[name="robots"]').getAttribute('content')) ?? '';
    expect(robots).toContain('noindex');
    expect(robots).toContain('nofollow');
    const demoBanner = page.getByRole('status');
    await expect(demoBanner).toHaveCount(1);
    await expect(demoBanner).toContainText(config.locale === 'ar' ? 'بيئة تجريبية' : 'Demo environment');
  });

  test(`/${config.locale}/student renders a limited student profile shell`, async ({ page }) => {
    const response = await page.goto(`/${config.locale}/student`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', config.locale);
    await expect(page.locator('html')).toHaveAttribute('dir', config.direction);
    await expect(page.getByRole('heading', { level: 1, name: config.studentTitle })).toBeVisible();
    await expect(page.getByRole('navigation', { name: config.locale === 'ar' ? 'تنقل الطالب' : 'Student navigation' })).toBeVisible();
    for (const label of config.studentNavigation) {
      await expect(page.getByRole('link', { name: label, exact: true })).toBeVisible();
    }
    await expect(page.getByRole('link', { name: config.publicLink, exact: true })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /طلبات التسجيل|Registration Requests/ })).toHaveCount(0);
    await expect(page.getByRole('link', { name: /البرامج|Programs|Courses|المواد التعليمية/ })).toHaveCount(0);
    await expect(page.locator('main')).toHaveCount(1);
    const robots = (await page.locator('meta[name="robots"]').getAttribute('content')) ?? '';
    expect(robots).toContain('noindex');
    expect(robots).toContain('nofollow');
    const demoBanner = page.getByRole('status');
    await expect(demoBanner).toHaveCount(1);
    await expect(demoBanner).toContainText(config.locale === 'ar' ? 'بيئة تجريبية' : 'Demo environment');
  });
}
