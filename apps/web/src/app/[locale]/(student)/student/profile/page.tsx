import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { StudentProfileView } from '@/features/student/StudentViews';

export default async function StudentProfilePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <StudentProfileView locale={rawLocale} dict={getDictionary(rawLocale)} />;
}
