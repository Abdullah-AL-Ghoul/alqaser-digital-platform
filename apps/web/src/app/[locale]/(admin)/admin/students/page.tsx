import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { StudentDirectory } from '@/features/admin/ManagementViews';

export default async function AdminStudentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <StudentDirectory locale={rawLocale} dict={getDictionary(rawLocale)} />;
}
