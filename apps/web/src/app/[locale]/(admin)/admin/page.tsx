import {
  Activity, ClipboardList, FileText, Newspaper, Settings2, Users, UserRoundCog,
} from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { PlatformPageHeader } from '@/components/platform/PlatformPageHeader';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';

const CARDS = [
  { key: 'applications', href: '/applications', icon: ClipboardList },
  { key: 'students', href: '/students', icon: Users },
  { key: 'attendance', href: '/attendance', icon: Activity },
  { key: 'news', href: '/news', icon: Newspaper },
  { key: 'content', href: '/content', icon: FileText },
  { key: 'reports', href: '/reports', icon: Activity },
  { key: 'staff', href: '/staff', icon: UserRoundCog },
  { key: 'settings', href: '/settings', icon: Settings2 },
  { key: 'activity', href: '/activity', icon: Activity },
] as const;

export default async function AdminOverviewPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <PlatformStatusBadge>{dict.platform.demoModeTitle}</PlatformStatusBadge>
        <span className="text-xs font-medium text-ink-muted">{dict.platform.adminOverviewLabel}</span>
      </div>
      <PlatformPageHeader eyebrow={dict.platform.adminEyebrow} title={dict.platform.adminTitle} description={dict.platform.adminDescription} />
      <section aria-label={dict.platform.adminSectionsHeading}>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-ink">{dict.platform.adminSectionsHeading}</h2>
          <span className="text-xs text-ink-muted">{dict.platform.demoDataLabel}</span>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {CARDS.map((card) => {
            const Icon = card.icon;
            const item = dict.platform.adminCards[card.key];
            return (
              <Link key={card.key} href={`/${locale}/admin${card.href}`} className="group rounded-2xl border border-line bg-canvas/60 p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-surface hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
                <span className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-brand"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="font-display text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-secondary">{item.description}</p>
                <p className="mt-4 text-[11px] font-semibold text-ink-muted">{dict.platform.demoDataLabel}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
