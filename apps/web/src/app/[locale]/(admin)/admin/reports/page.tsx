import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { DemoReports } from '@/features/admin/ManagementViews';

export default async function AdminReportsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <DemoReports dict={getDictionary(rawLocale)} />;
}
