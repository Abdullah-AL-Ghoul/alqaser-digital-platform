'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarCheck, Home, Newspaper, UserRound } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { SkipLink } from '@/components/layout/SkipLink';
import { DemoModeBanner } from '@/components/platform/DemoModeBanner';
import { cn } from '@/lib/utils/cn';

const ITEMS = [
  { key: 'overview', path: '', icon: Home },
  { key: 'profile', path: '/profile', icon: UserRound },
  { key: 'attendance', path: '/attendance', icon: CalendarCheck },
  { key: 'news', path: '/news', icon: Newspaper },
] as const;

export function StudentShell({ locale, dict, children }: { locale: Locale; dict: UiDictionary; children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-dvh bg-canvas">
      <SkipLink label={dict.skipToContent} />
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex min-h-[68px] w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-sm font-extrabold tracking-wide text-ink-inverse">Q</div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold text-ink">{dict.brand.name}</p>
              <p className="mt-0.5 text-[11px] font-medium text-ink-muted">{dict.platform.studentWorkspaceLabel}</p>
            </div>
          </div>
          <span className="hidden rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink-secondary sm:inline-flex">{dict.platform.studentAreaLabel}</span>
        </div>
      </header>
      <DemoModeBanner dict={dict} />
      <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-6 rounded-2xl border border-line bg-surface p-2.5 shadow-xs sm:p-3">
          <nav aria-label={dict.platform.studentNavigationAria}>
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {ITEMS.map((item) => {
                const Icon = item.icon;
                const href = `/${locale}/student${item.path}`;
                const active = pathname === href;
                return <li key={item.key}><Link href={href} aria-current={active ? 'page' : undefined} className={cn('flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand', active ? 'border-brand/30 bg-brand-soft text-brand' : 'border-line bg-surface text-ink-secondary hover:bg-canvas hover:text-ink')}><Icon className="h-4 w-4 shrink-0" aria-hidden="true" /><span>{dict.platform.studentNav[item.key]}</span></Link></li>;
              })}
            </ul>
          </nav>
        </div>
        <main id="main-content" tabIndex={-1} className="min-w-0 rounded-2xl border border-line bg-surface p-4 shadow-xs sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
