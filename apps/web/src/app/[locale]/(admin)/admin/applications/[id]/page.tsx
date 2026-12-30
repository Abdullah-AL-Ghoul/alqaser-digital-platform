import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { ApplicationDetail } from '@/features/admin/applications/ApplicationDetail';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminApplicationDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale: rawLocale, id } = await params;
  if (!isLocale(rawLocale)) notFound();
  const dict = getDictionary(rawLocale);
  return <ApplicationDetail applicationId={id} locale={rawLocale} dict={dict} />;
}
