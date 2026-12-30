'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { ApplicationStatus, Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import type { DemoApplication } from '@/mocks/platformDemoTypes';
import { getDemoStoreVersion, listDemoApplications, subscribeDemoStore } from '@/mocks/platformDemoStore';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';
import { TextInput } from '@/components/forms/FormFields';

const STATUS_OPTIONS: ApplicationStatus[] = [
  'PENDING',
  'NEEDS_INFO',
  'APPROVED',
  'REJECTED',
  'WITHDRAWN',
];

function statusTone(status: ApplicationStatus): 'neutral' | 'success' | 'warning' | 'danger' {
  if (status === 'APPROVED') return 'success';
  if (status === 'REJECTED') return 'danger';
  if (status === 'PENDING') return 'warning';
  return 'neutral';
}

export function ApplicationInbox({
  locale,
  dict,
}: {
  locale: Locale;
  dict: UiDictionary;
}) {
  const storeVersion = useSyncExternalStore(
    subscribeDemoStore,
    getDemoStoreVersion,
    () => 0,
  );
  const applications = useMemo(() => listDemoApplications(), [storeVersion]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<ApplicationStatus | 'ALL'>('ALL');

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();
    return applications.filter((application) => {
      const matchesQuery = !normalized || [
        application.fullName,
        application.email,
        application.referenceCode,
      ].some((value) => value.toLocaleLowerCase().includes(normalized));
      return matchesQuery && (status === 'ALL' || application.status === status);
    });
  }, [applications, query, status]);

  const formatDate = (value: string) =>
    new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value));

  return (
    <div className="space-y-6">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
        <PlatformStatusBadge tone="warning">{dict.platform.applicationDemoDataLabel}</PlatformStatusBadge>
        <span className="text-xs font-semibold text-ink-muted">
          {filtered.length} / {applications.length}
        </span>
      </div>
      <PlatformPageHeader
        eyebrow={dict.platform.adminApplicationsEyebrow}
        title={dict.platform.adminApplicationsTitle}
        description={dict.platform.adminApplicationsDescription}
      />

      <div className="grid gap-4 rounded-2xl border border-line bg-canvas/60 p-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:p-5">
        <div className="space-y-1.5">
          <label htmlFor="application-search" className="text-sm font-semibold text-ink">
            {dict.platform.applicationSearchLabel}
          </label>
          <TextInput
            id="application-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={dict.platform.applicationSearchPlaceholder}
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor="application-status" className="text-sm font-semibold text-ink">
            {dict.platform.applicationStatusLabel}
          </label>
          <select
            id="application-status"
            value={status}
            onChange={(event) => setStatus(event.target.value as ApplicationStatus | 'ALL')}
            className="min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <option value="ALL">{dict.platform.applicationAllStatuses}</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {dict.platform.applicationStatusLabels[option]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {applications.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line-strong bg-canvas/50 px-5 py-12 text-center">
          <h2 className="font-display text-lg font-bold text-ink">
            {dict.platform.applicationEmptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-ink-secondary">
            {dict.platform.applicationEmptyBody}
          </p>
        </section>
      ) : filtered.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line-strong bg-canvas/50 px-5 py-10 text-center">
          <p className="text-sm leading-7 text-ink-secondary">{dict.platform.applicationNoResults}</p>
        </section>
      ) : (
        <div className="grid gap-3">
          {filtered.map((application) => (
            <article
              key={application.id}
              className="rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-brand/40 sm:p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-base font-bold text-ink">{application.fullName}</h2>
                    <PlatformStatusBadge tone={statusTone(application.status)}>
                      {dict.platform.applicationStatusLabels[application.status]}
                    </PlatformStatusBadge>
                    <PlatformStatusBadge>{dict.platform.applicationDemoDataLabel}</PlatformStatusBadge>
                  </div>
                  <div className="grid gap-2 text-sm text-ink-secondary sm:grid-cols-2">
                    <p className="break-all" dir="ltr">{application.email}</p>
                    <p dir="ltr">{application.phone}</p>
                    <p>{application.type === 'student' ? dict.platform.applicationTypeStudent : dict.platform.applicationTypePartner}</p>
                    <p>{dict.platform.applicationSubmittedLabel}: {formatDate(application.submittedAt)}</p>
                  </div>
                  <p className="text-xs font-semibold text-ink-muted">
                    {dict.platform.applicationReferenceLabel}: <span className="alq-tabular">{application.referenceCode}</span>
                  </p>
                </div>
                <Link
                  href={`/${locale}/admin/applications/${application.id}`}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-brand/50 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  {dict.platform.applicationViewDetails}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
