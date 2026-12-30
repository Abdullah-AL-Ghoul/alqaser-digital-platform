import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { AttendanceManagement } from '@/features/admin/ManagementViews';

export default async function AdminAttendancePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <AttendanceManagement locale={rawLocale} dict={getDictionary(rawLocale)} />;
}
