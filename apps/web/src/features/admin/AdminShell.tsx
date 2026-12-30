'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity, ClipboardList, FileText, LayoutDashboard, Newspaper, Settings2, Users, UserRoundCog,
} from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { SkipLink } from '@/components/layout/SkipLink';
import { DemoModeBanner } from '@/components/platform/DemoModeBanner';
import { cn } from '@/lib/utils/cn';

const ITEMS = [
  { key: 'overview', path: '', icon: LayoutDashboard },
  { key: 'applications', path: '/applications', icon: ClipboardList },
  { key: 'students', path: '/students', icon: Users },
  { key: 'attendance', path: '/attendance', icon: Activity },
  { key: 'news', path: '/news', icon: Newspaper },
  { key: 'content', path: '/content', icon: FileText },
  { key: 'reports', path: '/reports', icon: Activity },
  { key: 'staff', path: '/staff', icon: UserRoundCog },
  { key: 'settings', path: '/settings', icon: Settings2 },
  { key: 'activity', path: '/activity', icon: Activity },
] as const;

export function AdminShell({
  locale, dict, children,
}: {
  locale: Locale;
  dict: UiDictionary;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh bg-canvas">
      <SkipLink label={dict.skipToContent} />
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex min-h-[68px] w-full max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-sm font-extrabold tracking-wide text-ink-inverse">Q</div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-ink">{dict.brand.name}</p>
              <p className="mt-0.5 text-[11px] font-medium text-ink-muted">{dict.platform.adminWorkspaceLabel}</p>
            </div>
          </div>
          <span className="hidden rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-secondary sm:inline-flex">{dict.platform.adminAreaLabel}</span>
        </div>
      </header>
      <DemoModeBanner dict={dict} />
      <div className="mx-auto grid min-h-[calc(100dvh-132px)] w-full max-w-[1600px] grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-8">
        <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-2xl border border-line bg-surface p-2.5 shadow-xs sm:p-3">
            <p className="mb-2 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">{dict.platform.adminNavigationHeading}</p>
            <nav aria-label={dict.platform.adminNavigationAria}>
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
                {ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.key}>
                      {(() => {
                        const href = `/${locale}/admin${item.path}`;
                        const active = pathname === href;
                        return (
                          <Link
                            href={href}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                              'group flex min-h-11 items-center gap-2.5 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                              active
                                ? 'border-brand/30 bg-brand-soft text-brand'
                                : 'border-transparent text-ink-secondary hover:border-line hover:bg-canvas hover:text-ink',
                            )}
                          >
                            <Icon className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
                            <span>{dict.platform.adminNav[item.key]}</span>
                          </Link>
                        );
                      })()}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </aside>
        <main id="main-content" tabIndex={-1} className="min-w-0 rounded-2xl border border-line bg-surface p-4 shadow-xs sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
