'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import {
  createDemoNews,
  getDemoStoreVersion,
  listDemoAttendance,
  listDemoNews,
  listDemoStudents,
  subscribeDemoStore,
  updateDemoAttendanceRecord,
  updateDemoNews,
} from '@/mocks/platformDemoStore';
import type { DemoAttendanceRecord, DemoNewsItem } from '@/mocks/platformDemoTypes';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';
import { TextInput, TextArea } from '@/components/forms/FormFields';

function useDemoStoreVersion(): number {
  return useSyncExternalStore(subscribeDemoStore, getDemoStoreVersion, () => 0);
}

function RecordNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-warning-border bg-warning-bg/40 px-4 py-3">
      <PlatformStatusBadge tone="warning">{children}</PlatformStatusBadge>
      <span className="text-xs text-ink-muted">DEMO · In-memory preview</span>
    </div>
  );
}

export function StudentDirectory({ locale, dict }: { locale: Locale; dict: UiDictionary }) {
  const version = useDemoStoreVersion();
  void version;
  const students = listDemoStudents();
  const [query, setQuery] = useState('');
  const filtered = students.filter((student) => {
    const needle = query.trim().toLocaleLowerCase();
    return !needle || [student.fullName, student.email, student.referenceCode]
      .some((value) => value.toLocaleLowerCase().includes(needle));
  });

  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminStudentsEyebrow} title={dict.platform.adminStudentsTitle} description={dict.platform.adminStudentsDescription} />
      <div className="max-w-xl space-y-1.5">
        <label htmlFor="student-search" className="text-sm font-semibold text-ink">{dict.platform.adminStudentSearchLabel}</label>
        <TextInput id="student-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={dict.platform.adminStudentSearchPlaceholder} />
      </div>
      {students.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line-strong bg-canvas/50 p-8 text-center">
          <h2 className="font-display text-lg font-bold text-ink">{dict.platform.adminStudentsEmptyTitle}</h2>
          <p className="mt-2 text-sm leading-7 text-ink-secondary">{dict.platform.adminStudentsEmptyBody}</p>
        </section>
      ) : filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-ink-secondary">{dict.platform.applicationNoResults}</p>
      ) : (
        <div className="grid gap-3">
          {filtered.map((student) => (
            <article key={student.id} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display font-bold text-ink">{student.fullName}</h2>
                  <PlatformStatusBadge>{dict.platform.applicationDemoDataLabel}</PlatformStatusBadge>
                </div>
                <p className="break-all text-sm text-ink-secondary" dir="ltr">{student.email}</p>
                <p className="text-xs text-ink-muted">{dict.platform.adminStudentReference}: {student.referenceCode}</p>
              </div>
              <Link href={`/${locale}/admin/students/${student.id}`} className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:border-brand/50 hover:bg-brand-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                {dict.platform.adminStudentView}
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function StudentAdminDetail({ studentId, locale, dict }: { studentId: string; locale: Locale; dict: UiDictionary }) {
  const version = useDemoStoreVersion();
  void version;
  const student = listDemoStudents().find((item) => item.id === studentId) ?? null;
  const attendance = listDemoAttendance().filter((item) => item.studentId === studentId);

  if (!student) {
    return (
      <section className="space-y-4 rounded-2xl border border-dashed border-line-strong bg-canvas/50 p-8 text-center">
        <h1 className="font-display text-xl font-bold text-ink">{dict.platform.applicationMissingTitle}</h1>
        <p className="text-sm text-ink-secondary">{dict.platform.applicationMissingBody}</p>
        <Link href={`/${locale}/admin/students`} className="inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold">{dict.platform.adminStudentBack}</Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader
        eyebrow={dict.platform.adminStudentsEyebrow}
        title={dict.platform.adminStudentDetailsTitle}
        actions={<Link href={`/${locale}/admin/students`} className="inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold">{dict.platform.adminStudentBack}</Link>}
      />
      <section className="rounded-2xl border border-line bg-canvas/60 p-5 sm:p-6">
        <dl className="grid gap-5 sm:grid-cols-2">
          <div><dt className="text-xs font-semibold text-ink-muted">{dict.join.fullNameLabel}</dt><dd className="mt-1 font-bold text-ink">{student.fullName}</dd></div>
          <div><dt className="text-xs font-semibold text-ink-muted">{dict.platform.applicationEmailLabel}</dt><dd className="mt-1 break-all text-sm text-ink" dir="ltr">{student.email}</dd></div>
          <div><dt className="text-xs font-semibold text-ink-muted">{dict.platform.applicationPhoneLabel}</dt><dd className="mt-1 text-sm text-ink" dir="ltr">{student.phone}</dd></div>
          <div><dt className="text-xs font-semibold text-ink-muted">{dict.platform.adminStudentReference}</dt><dd className="mt-1 text-sm text-ink">{student.referenceCode}</dd></div>
          <div><dt className="text-xs font-semibold text-ink-muted">{dict.platform.adminStudentRegistrationStatus}</dt><dd className="mt-1"><PlatformStatusBadge tone="success">{dict.platform.applicationStatusLabels[student.registrationStatus]}</PlatformStatusBadge></dd></div>
          <div><dt className="text-xs font-semibold text-ink-muted">{dict.platform.applicationDemoDataLabel}</dt><dd className="mt-1 text-sm text-ink">dev_mock</dd></div>
        </dl>
      </section>
      <section className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-display font-bold text-ink">{dict.platform.adminAttendanceTitle}</h2>
        <p className="mt-1 text-sm text-ink-secondary">{attendance.length} · {dict.platform.applicationDemoDataLabel}</p>
        <Link href={`/${locale}/admin/attendance`} className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold">{dict.platform.adminNav.attendance}</Link>
      </section>
    </div>
  );
}

export function AttendanceManagement({ locale, dict }: { locale: Locale; dict: UiDictionary }) {
  const version = useDemoStoreVersion();
  void version;
  const students = listDemoStudents();
  const records = listDemoAttendance();
  const [studentFilter, setStudentFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('ALL');
  const [notice, setNotice] = useState(false);
  const filtered = records.filter((record) =>
    (studentFilter === 'ALL' || record.studentId === studentFilter) &&
    (dateFilter === 'ALL' || record.date === dateFilter)
  );
  const studentName = (id: string) => students.find((student) => student.id === id)?.fullName ?? id;
  const changeStatus = (record: DemoAttendanceRecord, status: 'present' | 'absent') => {
    updateDemoAttendanceRecord(record.id, status);
    setNotice(true);
  };
  const dates = [...new Set(records.map((record) => record.date))].sort().reverse();

  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminAttendanceEyebrow} title={dict.platform.adminAttendanceTitle} description={dict.platform.adminAttendanceDescription} />
      {notice && <p role="status" className="rounded-xl border border-success-border bg-success-bg p-3 text-sm text-success-fg">{dict.platform.adminAttendanceChanged}</p>}
      <div className="grid gap-4 rounded-2xl border border-line bg-canvas/60 p-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="attendance-student" className="text-sm font-semibold text-ink">{dict.platform.adminAttendanceStudentFilter}</label>
          <select id="attendance-student" value={studentFilter} onChange={(event) => setStudentFilter(event.target.value)} className="min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm">
            <option value="ALL">{dict.platform.adminAttendanceAllStudents}</option>
            {students.map((student) => <option key={student.id} value={student.id}>{student.fullName}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="attendance-date" className="text-sm font-semibold text-ink">{dict.platform.adminAttendanceDateFilter}</label>
          <select id="attendance-date" value={dateFilter} onChange={(event) => setDateFilter(event.target.value)} className="min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm">
            <option value="ALL">{dict.platform.adminAttendanceAllDates}</option>
            {dates.map((date) => <option key={date} value={date}>{date}</option>)}
          </select>
        </div>
      </div>
      {filtered.length === 0 ? <p className="rounded-xl border border-dashed border-line p-8 text-center text-sm text-ink-secondary">{dict.platform.adminAttendanceEmpty}</p> : (
        <div className="grid gap-3">
          {filtered.map((record) => (
            <article key={record.id} className="grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
              <div className="space-y-1">
                <h2 className="font-semibold text-ink">{studentName(record.studentId)}</h2>
                <p className="text-sm text-ink-secondary">{new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en', { dateStyle: 'medium' }).format(new Date(record.date + 'T12:00:00'))}</p>
                <PlatformStatusBadge tone={record.status === 'present' ? 'success' : 'warning'}>{record.status === 'present' ? dict.platform.adminAttendancePresent : dict.platform.adminAttendanceAbsent}</PlatformStatusBadge>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => changeStatus(record, 'present')} className="min-h-11 rounded-lg border border-line-strong px-3 py-2 text-xs font-semibold hover:bg-brand-soft">{dict.platform.adminAttendanceChangeToPresent}</button>
                <button type="button" onClick={() => changeStatus(record, 'absent')} className="min-h-11 rounded-lg border border-line-strong px-3 py-2 text-xs font-semibold hover:bg-brand-soft">{dict.platform.adminAttendanceChangeToAbsent}</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function NewsManagement({ locale, dict }: { locale: Locale; dict: UiDictionary }) {
  const version = useDemoStoreVersion();
  void version;
  const news = listDemoNews();
  const [titleAr, setTitleAr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [summaryAr, setSummaryAr] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [date, setDate] = useState('2026-12-30');
  const [notice, setNotice] = useState(false);
  const [editNotice, setEditNotice] = useState(false);
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [editTitleAr, setEditTitleAr] = useState('');
  const [editTitleEn, setEditTitleEn] = useState('');
  const [editSummaryAr, setEditSummaryAr] = useState('');
  const [editSummaryEn, setEditSummaryEn] = useState('');

  const create = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!titleAr.trim() || !titleEn.trim() || !summaryAr.trim() || !summaryEn.trim() || !date) return;
    createDemoNews({ title: { ar: titleAr.trim(), en: titleEn.trim() }, summary: { ar: summaryAr.trim(), en: summaryEn.trim() }, publishedAt: date, status: 'draft' });
    setTitleAr(''); setTitleEn(''); setSummaryAr(''); setSummaryEn(''); setNotice(true);
  };

  const beginEdit = (item: DemoNewsItem) => {
    setEditingNewsId(item.id);
    setEditTitleAr(item.title.ar);
    setEditTitleEn(item.title.en);
    setEditSummaryAr(item.summary.ar);
    setEditSummaryEn(item.summary.en);
    setEditNotice(false);
  };

  const cancelEdit = () => setEditingNewsId(null);

  const saveEdit = (event: React.FormEvent<HTMLFormElement>, itemId: string) => {
    event.preventDefault();
    if (!editTitleAr.trim() || !editTitleEn.trim() || !editSummaryAr.trim() || !editSummaryEn.trim()) return;
    updateDemoNews(itemId, {
      title: { ar: editTitleAr.trim(), en: editTitleEn.trim() },
      summary: { ar: editSummaryAr.trim(), en: editSummaryEn.trim() },
    });
    setEditingNewsId(null);
    setEditNotice(true);
  };

  const toggle = (item: DemoNewsItem) => updateDemoNews(item.id, { status: item.status === 'published' ? 'draft' : 'published' });

  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminNewsEyebrow} title={dict.platform.adminNewsTitle} description={dict.platform.adminNewsDescription} />
      {notice && <p role="status" className="rounded-xl border border-success-border bg-success-bg p-3 text-sm text-success-fg">{dict.platform.adminNewsCreated}</p>}
      {editNotice && <p role="status" className="rounded-xl border border-success-border bg-success-bg p-3 text-sm text-success-fg">{dict.platform.adminNewsUpdated}</p>}
      <form onSubmit={create} className="space-y-4 rounded-2xl border border-line bg-canvas/60 p-4 sm:p-5">
        <h2 className="font-display font-bold text-ink">{dict.platform.adminNewsCreateTitle}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5"><label htmlFor="news-title-ar" className="text-sm font-semibold">{dict.platform.adminNewsTitleAr}</label><TextInput id="news-title-ar" required value={titleAr} onChange={(event) => setTitleAr(event.target.value)} /></div>
          <div className="space-y-1.5"><label htmlFor="news-title-en" className="text-sm font-semibold">{dict.platform.adminNewsTitleEn}</label><TextInput id="news-title-en" required value={titleEn} onChange={(event) => setTitleEn(event.target.value)} dir="ltr" /></div>
          <div className="space-y-1.5"><label htmlFor="news-summary-ar" className="text-sm font-semibold">{dict.platform.adminNewsSummaryAr}</label><TextArea id="news-summary-ar" required rows={3} value={summaryAr} onChange={(event) => setSummaryAr(event.target.value)} /></div>
          <div className="space-y-1.5"><label htmlFor="news-summary-en" className="text-sm font-semibold">{dict.platform.adminNewsSummaryEn}</label><TextArea id="news-summary-en" required rows={3} value={summaryEn} onChange={(event) => setSummaryEn(event.target.value)} dir="ltr" /></div>
        </div>
        <div className="max-w-xs space-y-1.5"><label htmlFor="news-date" className="text-sm font-semibold">{dict.platform.adminNewsDate}</label><TextInput id="news-date" type="date" required value={date} onChange={(event) => setDate(event.target.value)} /></div>
        <button type="submit" className="min-h-11 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-ink-inverse">{dict.platform.adminNewsCreateButton}</button>
      </form>
      <div className="grid gap-3">
        {news.map((item) => (
          <article key={item.id} className="space-y-3 rounded-2xl border border-line bg-surface p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <PlatformStatusBadge>{item.status === 'published' ? dict.platform.adminNewsPublished : dict.platform.adminNewsDraft}</PlatformStatusBadge>
              <PlatformStatusBadge>{dict.platform.applicationDemoDataLabel}</PlatformStatusBadge>
              <span className="text-xs text-ink-muted">{item.publishedAt}</span>
            </div>
            <h2 className="font-display font-bold text-ink">{item.title[locale]}</h2>
            <p className="text-sm leading-7 text-ink-secondary">{item.summary[locale]}</p>
            {editingNewsId === item.id ? (
              <form onSubmit={(event) => saveEdit(event, item.id)} className="space-y-4 rounded-xl border border-line bg-canvas/60 p-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor={`edit-news-title-ar-${item.id}`} className="text-sm font-semibold text-ink">{dict.platform.adminNewsEditTitleAr}</label>
                    <TextInput id={`edit-news-title-ar-${item.id}`} required value={editTitleAr} onChange={(event) => setEditTitleAr(event.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor={`edit-news-title-en-${item.id}`} className="text-sm font-semibold text-ink">{dict.platform.adminNewsEditTitleEn}</label>
                    <TextInput id={`edit-news-title-en-${item.id}`} required value={editTitleEn} onChange={(event) => setEditTitleEn(event.target.value)} dir="ltr" />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor={`edit-news-summary-ar-${item.id}`} className="text-sm font-semibold text-ink">{dict.platform.adminNewsEditSummaryAr}</label>
                    <TextArea id={`edit-news-summary-ar-${item.id}`} required rows={3} value={editSummaryAr} onChange={(event) => setEditSummaryAr(event.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor={`edit-news-summary-en-${item.id}`} className="text-sm font-semibold text-ink">{dict.platform.adminNewsEditSummaryEn}</label>
                    <TextArea id={`edit-news-summary-en-${item.id}`} required rows={3} value={editSummaryEn} onChange={(event) => setEditSummaryEn(event.target.value)} dir="ltr" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="submit" className="min-h-11 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-ink-inverse">{dict.platform.adminNewsSave}</button>
                  <button type="button" onClick={cancelEdit} className="min-h-11 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink">{dict.platform.adminNewsCancel}</button>
                </div>
              </form>
            ) : (
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => beginEdit(item)} className="min-h-11 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold hover:bg-brand-soft">{dict.platform.adminNewsEdit}</button>
                <button type="button" onClick={() => toggle(item)} className="min-h-11 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold hover:bg-brand-soft">
                  {item.status === 'published' ? dict.platform.adminNewsUnpublish : dict.platform.adminNewsPublish}
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export function ContentManagement({ dict }: { dict: UiDictionary }) {
  const sections = [
    dict.platform.adminContentAbout,
    dict.platform.adminContentPrograms,
    dict.platform.adminContentNews,
    dict.platform.adminContentPartners,
    dict.platform.adminContentGallery,
    dict.platform.adminContentPrivacy,
  ];
  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.adminContentPreviewOnly}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminContentEyebrow} title={dict.platform.adminContentTitle} description={dict.platform.adminContentDescription} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map((section) => (
          <article key={section} className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-display font-bold text-ink">{section}</h2>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <PlatformStatusBadge>{dict.platform.adminContentNotConnected}</PlatformStatusBadge>
              <span className="text-xs text-ink-muted">{dict.platform.adminContentPreviewOnly}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function DemoReports({ dict }: { dict: UiDictionary }) {
  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminReportsEyebrow} title={dict.platform.adminReportsTitle} description={dict.platform.adminReportsDescription} />
      <section className="rounded-2xl border border-dashed border-line-strong bg-canvas/50 p-8 text-center">
        <h2 className="font-display text-lg font-bold text-ink">{dict.platform.adminReportsEmptyTitle}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-ink-secondary">{dict.platform.adminReportsEmptyBody}</p>
      </section>
    </div>
  );
}

export function StaffAndRoles({ dict }: { dict: UiDictionary }) {
  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminStaffEyebrow} title={dict.platform.adminStaffTitle} description={dict.platform.adminStaffDescription} />
      <section className="space-y-2 rounded-2xl border border-warning-border bg-warning-bg/40 p-5">
        <PlatformStatusBadge tone="warning">{dict.platform.applicationAllStatuses}</PlatformStatusBadge>
        <h2 className="font-display text-lg font-bold text-ink">{dict.platform.adminRolesNotConfigured}</h2>
        <p className="text-sm leading-7 text-ink-secondary">{dict.platform.adminRolesNotConfiguredBody}</p>
      </section>
      <section className="rounded-2xl border border-dashed border-line-strong p-5">
        <h2 className="font-semibold text-ink">{dict.platform.adminStaffDirectoryNotConnected}</h2>
        <p className="mt-2 text-sm text-ink-secondary">{dict.platform.adminRolesNotConfiguredBody}</p>
      </section>
    </div>
  );
}

export function PlatformSettings({ dict }: { dict: UiDictionary }) {
  const [compact, setCompact] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('ar');

  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminSettingsEyebrow} title={dict.platform.adminSettingsTitle} description={dict.platform.adminSettingsDescription} />
      <p className="rounded-xl border border-info-border bg-info-bg p-3 text-sm text-info-fg">{dict.platform.adminSettingsNotSaved}</p>
      <section className="space-y-5 rounded-2xl border border-line bg-surface p-5">
        <label className="flex min-h-12 items-center justify-between gap-4 text-sm font-medium text-ink">
          <span>{dict.platform.adminSettingsCompact}</span>
          <input type="checkbox" checked={compact} onChange={(event) => setCompact(event.target.checked)} className="h-5 w-5 accent-brand" />
        </label>
        <div className="h-px bg-line" />
        <label className="flex min-h-12 items-center justify-between gap-4 text-sm font-medium text-ink">
          <span>{dict.platform.adminSettingsNotifications}</span>
          <input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} className="h-5 w-5 accent-brand" />
        </label>
        <div className="h-px bg-line" />
        <div className="max-w-sm space-y-1.5">
          <label htmlFor="preview-language" className="text-sm font-semibold text-ink">{dict.platform.adminSettingsLanguage}</label>
          <select id="preview-language" value={language} onChange={(event) => setLanguage(event.target.value)} className="min-h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm">
            <option value="ar">العربية</option><option value="en">English</option>
          </select>
        </div>
        <button type="button" onClick={() => { setCompact(false); setNotifications(true); setLanguage('ar'); }} className="min-h-11 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold hover:bg-brand-soft">{dict.platform.adminSettingsReset}</button>
      </section>
    </div>
  );
}

export function DemoActivity({ dict }: { dict: UiDictionary }) {
  return (
    <div className="space-y-6">
      <RecordNotice>{dict.platform.applicationDemoDataLabel}</RecordNotice>
      <PlatformPageHeader eyebrow={dict.platform.adminActivityEyebrow} title={dict.platform.adminActivityTitle} description={dict.platform.adminActivityDescription} />
      <section className="rounded-2xl border border-dashed border-line-strong bg-canvas/50 p-8 text-center">
        <h2 className="font-display text-lg font-bold text-ink">{dict.platform.adminActivityEmptyTitle}</h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-7 text-ink-secondary">{dict.platform.adminActivityEmptyBody}</p>
      </section>
    </div>
  );
}
