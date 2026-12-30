import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ActivationDemoState } from '@/features/account-activation/ActivationStatePanel';
import { ActivationStatePanel } from '@/features/account-activation/ActivationStatePanel';
import { AccountActivationForm } from '@/features/account-activation/AccountActivationForm';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';

const ALLOWED_STATES = new Set<ActivationDemoState>(['valid', 'expired', 'invalid', 'used']);

export default async function ActivateAccountPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ demoState?: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const { demoState } = await searchParams;
  const state: ActivationDemoState =
    demoState && ALLOWED_STATES.has(demoState as ActivationDemoState)
      ? (demoState as ActivationDemoState)
      : 'placeholder';
  const dict = getDictionary(rawLocale);

  return (
    <div className="space-y-6">
      <PlatformPageHeader
        eyebrow={dict.platform.activationEyebrow}
        title={dict.platform.activationTitle}
        description={dict.platform.activationDescription}
      />
      <ActivationStatePanel state={state} dict={dict} />
      {state === 'valid' && <AccountActivationForm dict={dict} />}
      <Link prefetch={false} href={`/${rawLocale}/student`} className="inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
        {dict.platform.activationBackStudent}
      </Link>
    </div>
  );
}
