import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { StudentShell } from '@/features/student/StudentShell';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function StudentLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const dict = getDictionary(rawLocale);
  return <StudentShell locale={rawLocale} dict={dict}>{children}</StudentShell>;
}
