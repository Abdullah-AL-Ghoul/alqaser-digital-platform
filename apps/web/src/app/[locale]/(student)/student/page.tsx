import { CalendarCheck, Newspaper, UserRound } from 'lucide-react';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';

const SECTIONS = [
  { key: 'profile', icon: UserRound },
  { key: 'attendance', icon: CalendarCheck },
  { key: 'news', icon: Newspaper },
] as const;

export default async function StudentOverviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const dict = getDictionary(rawLocale);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <PlatformStatusBadge>{dict.platform.demoModeTitle}</PlatformStatusBadge>
        <span className="text-xs text-ink-muted">{dict.platform.studentOverviewLabel}</span>
      </div>
      <PlatformPageHeader eyebrow={dict.platform.studentEyebrow} title={dict.platform.studentTitle} description={dict.platform.studentDescription} />
      <section aria-label={dict.platform.studentSectionsHeading}>
        <h2 className="mb-4 font-display text-lg font-bold text-ink">{dict.platform.studentSectionsHeading}</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            const item = dict.platform.studentSections[section.key];
            return <article key={section.key} className="rounded-2xl border border-line bg-canvas/60 p-5"><span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-brand"><Icon className="h-5 w-5" aria-hidden="true" /></span><h3 className="font-display text-base font-bold text-ink">{item.title}</h3><p className="mt-2 text-sm leading-6 text-ink-secondary">{item.description}</p></article>;
          })}
        </div>
      </section>
    </div>
  );
}
