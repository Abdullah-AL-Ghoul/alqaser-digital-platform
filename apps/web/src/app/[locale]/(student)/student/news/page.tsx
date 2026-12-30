import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { StudentNewsFeed } from '@/features/student/StudentViews';

export default async function StudentNewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <StudentNewsFeed locale={rawLocale} dict={getDictionary(rawLocale)} />;
}
