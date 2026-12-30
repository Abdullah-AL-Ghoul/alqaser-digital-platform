import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { StudentAttendanceView } from '@/features/student/StudentViews';

export default async function StudentAttendancePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <StudentAttendanceView locale={rawLocale} dict={getDictionary(rawLocale)} />;
}
