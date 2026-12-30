import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { StudentAdminDetail } from '@/features/admin/ManagementViews';

export default async function AdminStudentDetailPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale: rawLocale, id } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <StudentAdminDetail studentId={id} locale={rawLocale} dict={getDictionary(rawLocale)} />;
}
