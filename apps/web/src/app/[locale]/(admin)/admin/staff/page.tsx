import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { StaffAndRoles } from '@/features/admin/ManagementViews';

export default async function AdminStaffPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  return <StaffAndRoles dict={getDictionary(rawLocale)} />;
}
