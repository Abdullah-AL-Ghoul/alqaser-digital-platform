'use client';

import { useSyncExternalStore } from 'react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getDemoStudentProfile, getDemoStoreVersion, listDemoAttendance, listDemoNews, subscribeDemoStore } from '@/mocks/platformDemoStore';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';

function useDemoVersion(): number {
  return useSyncExternalStore(subscribeDemoStore, getDemoStoreVersion, () => 0);
}

function DemoMarker({ children }: { children: React.ReactNode }) {
  return (
    <PlatformStatusBadge tone="warning">{children}</PlatformStatusBadge>
  );
}

export function StudentProfileView({ locale, dict }: { locale: Locale; dict: UiDictionary }) {
  const version = useDemoVersion();
  void version;
  const profile = getDemoStudentProfile();

  if (!profile) {
    return (
      <section className="rounded-2xl border border-dashed border-line p-8 text-center">
        <h1 className="font-display text-xl font-bold text-ink">{dict.platform.studentProfileTitle}</h1>
        <p className="mt-2 text-sm text-ink-secondary">{dict.platform.studentAttendanceEmptyBody}</p>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DemoMarker>{dict.platform.demoModeTitle}</DemoMarker>
        <span className="text-xs text-ink-muted">dev_mock</span>
      </div>
      <PlatformPageHeader
        eyebrow={dict.platform.studentProfileEyebrow}
        title={dict.platform.studentProfileTitle}
        description={dict.platform.studentProfileDescription}
      />
      <section className="rounded-2xl border border-line bg-canvas/60 p-5 sm:p-6">
        <dl className="grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.join.fullNameLabel}</dt>
            <dd className="mt-1 text-base font-bold text-ink">{profile.fullName}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.studentProfileEmail}</dt>
            <dd className="mt-1 break-all text-sm text-ink" dir="ltr">{profile.email}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.studentProfilePhone}</dt>
            <dd className="mt-1 text-sm text-ink" dir="ltr">{profile.phone}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.studentProfileReference}</dt>
            <dd className="mt-1 text-sm text-ink" dir="ltr">{profile.referenceCode}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-ink-muted">{dict.platform.studentProfileRegistration}</dt>
            <dd className="mt-1"><PlatformStatusBadge tone="success">{dict.platform.applicationStatusLabels[profile.registrationStatus]}</PlatformStatusBadge></dd>
          </div>
        </dl>
      </section>
    </div>
  );
}

export function StudentAttendanceView({ locale, dict }: { locale: Locale; dict: UiDictionary }) {
  const version = useDemoVersion();
  void version;
  const profile = getDemoStudentProfile();
  const records = profile
    ? listDemoAttendance().filter((record) => record.studentId === profile.id).sort((a, b) => b.date.localeCompare(a.date))
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <DemoMarker>{dict.platform.demoModeTitle}</DemoMarker>
        <span className="text-xs text-ink-muted">{profile?.referenceCode ?? '—'}</span>
      </div>
      <PlatformPageHeader
        eyebrow={dict.platform.studentAttendanceEyebrow}
        title={dict.platform.studentAttendanceTitle}
        description={dict.platform.studentAttendanceDescription}
      />
      {records.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line-strong bg-canvas/50 p-8 text-center">
          <h2 className="font-display text-lg font-bold text-ink">{dict.platform.studentAttendanceEmptyTitle}</h2>
          <p className="mt-2 text-sm leading-7 text-ink-secondary">{dict.platform.studentAttendanceEmptyBody}</p>
        </section>
      ) : (
        <div className="grid gap-3">
          {records.map((record) => (
            <article key={record.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-4 sm:p-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-ink-muted">{dict.platform.studentAttendanceDate}</p>
                <p className="font-semibold text-ink">{new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en', { dateStyle: 'medium' }).format(new Date(record.date + 'T12:00:00'))}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-ink-muted">{dict.platform.studentAttendanceStatus}</p>
                <PlatformStatusBadge tone={record.status === 'present' ? 'success' : 'warning'}>
                  {record.status === 'present' ? dict.platform.studentAttendancePresent : dict.platform.studentAttendanceAbsent}
                </PlatformStatusBadge>
              </div>
              <DemoMarker>{dict.platform.demoModeTitle}</DemoMarker>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function StudentNewsFeed({ locale, dict }: { locale: Locale; dict: UiDictionary }) {
  const version = useDemoVersion();
  void version;
  const news = listDemoNews().filter((item) => item.status === 'published');

  return (
    <div className="space-y-6">
      <DemoMarker>{dict.platform.demoModeTitle}</DemoMarker>
      <PlatformPageHeader
        eyebrow={dict.platform.studentNewsEyebrow}
        title={dict.platform.studentNewsTitle}
        description={dict.platform.studentNewsDescription}
      />
      {news.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line-strong bg-canvas/50 p-8 text-center">
          <h2 className="font-display text-lg font-bold text-ink">{dict.platform.studentNewsEmptyTitle}</h2>
          <p className="mt-2 text-sm leading-7 text-ink-secondary">{dict.platform.studentNewsEmptyBody}</p>
        </section>
      ) : (
        <div className="grid gap-4">
          {news.map((item) => (
            <article key={item.id} className="space-y-3 rounded-2xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-center gap-2">
                <DemoMarker>{dict.platform.studentDemoMarker}</DemoMarker>
                <span className="text-xs text-ink-muted">{new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en', { dateStyle: 'medium' }).format(new Date(item.publishedAt + 'T12:00:00'))}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-ink">{item.title[locale]}</h2>
              <p className="text-sm leading-7 text-ink-secondary">{item.summary[locale]}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
