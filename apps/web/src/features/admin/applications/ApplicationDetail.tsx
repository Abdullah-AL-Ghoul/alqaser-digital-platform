'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { ApplicationStatus, Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import type { DemoApplication } from '@/mocks/platformDemoTypes';
import { getDemoApplication, getDemoStoreVersion, subscribeDemoStore, updateDemoApplicationStatus } from '@/mocks/platformDemoStore';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';
import { AcceptanceEmailPreview } from '@/features/admin/applications/AcceptanceEmailPreview';

const DECISIONS: Array<{ status: ApplicationStatus; key: 'applicationApprove' | 'applicationNeedInfo' | 'applicationReject'; tone: 'success' | 'neutral' | 'danger' }> = [
  { status: 'APPROVED', key: 'applicationApprove', tone: 'success' },
  { status: 'NEEDS_INFO', key: 'applicationNeedInfo', tone: 'neutral' },
  { status: 'REJECTED', key: 'applicationReject', tone: 'danger' },
];

function statusTone(status: ApplicationStatus): 'neutral' | 'success' | 'warning' | 'danger' {
  if (status === 'APPROVED') return 'success';
  if (status === 'REJECTED') return 'danger';
  if (status === 'PENDING') return 'warning';
  return 'neutral';
}

export function ApplicationDetail({
  applicationId,
  locale,
  dict,
}: {
  applicationId: string;
  locale: Locale;
  dict: UiDictionary;
}) {
  const storeVersion = useSyncExternalStore(
    subscribeDemoStore,
    getDemoStoreVersion,
    () => 0,
  );
  const application = useMemo(
    () => getDemoApplication(applicationId),
    [applicationId, storeVersion],
  );
  const [pendingStatus, setPendingStatus] = useState<ApplicationStatus | null>(null);
  const [emailPreview, setEmailPreview] = useState(false);
  const [updated, setUpdated] = useState(false);

  const confirmDecision = () => {
    if (!pendingStatus) return;
    const next = updateDemoApplicationStatus(applicationId, pendingStatus);
    if (next) {
      setUpdated(true);
      setEmailPreview(pendingStatus === 'APPROVED');
    }
    setPendingStatus(null);
  };

  if (!application) {
    return (
      <section className="space-y-4 rounded-2xl border border-dashed border-line-strong bg-canvas/50 p-6 text-center sm:p-10">
        <h1 className="font-display text-xl font-bold text-ink">{dict.platform.applicationMissingTitle}</h1>
        <p className="mx-auto max-w-xl text-sm leading-7 text-ink-secondary">{dict.platform.applicationMissingBody}</p>
        <Link href={`/${locale}/admin/applications`} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          {dict.platform.applicationBackToInbox}
        </Link>
      </section>
    );
  }

  const formatDate = new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(application.submittedAt));

  return (
    <div className="space-y-6">
      <PlatformPageHeader
        eyebrow={dict.platform.adminApplicationsEyebrow}
        title={dict.platform.applicationDetailTitle}
        description={dict.platform.applicationDetailDescription}
        actions={
          <Link href={`/${locale}/admin/applications`} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            {dict.platform.applicationBackToInbox}
          </Link>
        }
      />

      <section className="space-y-5 rounded-2xl border border-line bg-canvas/60 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <PlatformStatusBadge tone={statusTone(application.status)}>
            {dict.platform.applicationStatusLabels[application.status]}
          </PlatformStatusBadge>
          <PlatformStatusBadge>{dict.platform.applicationDemoDataLabel}</PlatformStatusBadge>
          <span className="text-xs font-semibold text-ink-muted">
            {dict.platform.applicationReferenceLabel}: {application.referenceCode}
          </span>
        </div>

        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0">
            <dt className="text-xs font-semibold text-ink-muted">{dict.join.fullNameLabel}</dt>
            <dd className="mt-1 text-sm font-bold text-ink">{application.fullName}</dd>
          </div>
          <div className="min-w-0">
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.applicationEmailLabel}</dt>
            <dd className="mt-1 break-all text-sm font-semibold text-ink" dir="ltr">{application.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.applicationPhoneLabel}</dt>
            <dd className="mt-1 text-sm text-ink" dir="ltr">{application.phone}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.applicationTypeLabel}</dt>
            <dd className="mt-1 text-sm text-ink">
              {application.type === 'student' ? dict.platform.applicationTypeStudent : dict.platform.applicationTypePartner}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.applicationSubmittedLabel}</dt>
            <dd className="mt-1 text-sm text-ink">{formatDate}</dd>
          </div>
          {application.programSlug && (
            <div>
              <dt className="text-xs font-semibold text-ink-muted">{dict.join.programLabel}</dt>
              <dd className="mt-1 text-sm text-ink">{application.programSlug}</dd>
            </div>
          )}
        </dl>

        <div className="space-y-2 border-t border-line pt-4">
          <h2 className="text-sm font-bold text-ink">{dict.join.detailsLabel}</h2>
          <p className="whitespace-pre-wrap text-sm leading-7 text-ink-secondary">
            {application.details || dict.platform.applicationNoDetails}
          </p>
        </div>
      </section>

      <section className="space-y-4 rounded-2xl border border-line bg-surface p-4 sm:p-6">
        <h2 className="font-display text-lg font-bold text-ink">{dict.platform.applicationDecisionTitle}</h2>
        {updated && (
          <p role="status" className="text-sm font-medium text-success-fg">
            {dict.platform.applicationUpdatedNotice}
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          {DECISIONS.map((decision) => (
            <button
              key={decision.status}
              type="button"
              onClick={() => setPendingStatus(decision.status)}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand/50 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {dict.platform[decision.key]}
            </button>
          ))}
        </div>

        {pendingStatus && (
          <div className="space-y-3 rounded-xl border border-warning-border bg-warning-bg/40 p-4">
            <h3 className="font-semibold text-ink">{dict.platform.applicationConfirmTitle}</h3>
            <p className="text-sm leading-6 text-ink-secondary">{dict.platform.applicationConfirmDescription}</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={confirmDecision}
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-ink-inverse hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {dict.platform.applicationConfirmButton}
              </button>
              <button
                type="button"
                onClick={() => setPendingStatus(null)}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {dict.platform.applicationCancelButton}
              </button>
            </div>
          </div>
        )}
      </section>

      {emailPreview && application.status === 'APPROVED' && (
        <AcceptanceEmailPreview application={application} locale={locale} dict={dict} />
      )}
    </div>
  );
}
