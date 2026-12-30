import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { ApplicationInbox } from '@/features/admin/applications/ApplicationInbox';

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminApplicationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  return <ApplicationInbox locale={locale} dict={dict} />;
}
