'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Clock } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { MediaAssetRecord, ProgramDetailRecord } from '@/content/types';
import { pickText } from '@/content/types';
import type { UiDictionary } from '@/content/ar/ui';
import { localePath } from '@/lib/localization/routes';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { EmptyState } from '@/components/feedback/EmptyState';
import { Button, LinkButton } from '@/components/buttons/Button';
import { MediaFrame } from '@/components/feedback/MediaFrame';

interface ProgramCatalogClientProps {
  programs: Array<{
    program: ProgramDetailRecord;
    asset: MediaAssetRecord | null;
  }>;
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}

export function ProgramCatalogClient({
  programs,
  locale,
  dict,
  previewUnapproved,
}: ProgramCatalogClientProps) {
  const [category, setCategory] = React.useState<string>('all');
  const [status, setStatus] = React.useState<string>('all');
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const categories = React.useMemo(
    () => Array.from(new Set(programs.map((entry) => entry.program.category))),
    [programs],
  );
  const statuses = React.useMemo(
    () => Array.from(new Set(programs.map((entry) => entry.program.status))),
    [programs],
  );

  const filtered = React.useMemo(
    () =>
      programs.filter((entry) => {
        const matchCat = category === 'all' || entry.program.category === category;
        const matchStatus = status === 'all' || entry.program.status === status;
        return matchCat && matchStatus;
      }),
    [programs, category, status],
  );

  if (programs.length === 0) {
    return (
      <EmptyState
        title={dict.programs.emptyTitle}
        description={dict.programs.emptyBody}
        action={
          <>
            <LinkButton href={localePath(locale, 'join')} variant="primary">
              {dict.common.applyNow}
            </LinkButton>
            <LinkButton href={localePath(locale, 'about')} variant="outline">
              {dict.nav.about}
            </LinkButton>
          </>
        }
      />
    );
  }

  const categoryLabel = (cat: string) =>
    cat === 'digital-economy' ? dict.programs.categoryDigitalEconomy : cat;

  const statusLabel = (st: string) => {
    switch (st) {
      case 'DRAFT':
        return dict.programs.statusDraft;
      case 'PUBLISHED':
        return dict.programs.statusPublished;
      case 'ACTIVE':
        return dict.programs.statusActive;
      case 'COMPLETED':
        return dict.programs.statusCompleted;
      default:
        return st;
    }
  };

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <p aria-live="polite" className="text-sm font-semibold text-ink">
          {dict.programs.resultCount.replace('{count}', String(filtered.length))}
        </p>
        <span className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink-muted">
          {dict.programs.directoryLabel}
        </span>
      </div>
      {(categories.length > 1 || statuses.length > 1) && (
        <div className="flex flex-wrap items-end gap-4 rounded-xl border border-line bg-surface p-4">
          {categories.length > 1 && (
            <label className="flex flex-col gap-1 text-sm font-medium text-ink">
              <span>{dict.programs.filterCategory}</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="min-h-10 rounded-lg border border-line-strong bg-canvas px-3 text-sm"
              >
                <option value="all">{dict.programs.filterAll}</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {categoryLabel(cat)}
                  </option>
                ))}
              </select>
            </label>
          )}
          {statuses.length > 1 && (
            <label className="flex flex-col gap-1 text-sm font-medium text-ink">
              <span>{dict.programs.filterStatus}</span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="min-h-10 rounded-lg border border-line-strong bg-canvas px-3 text-sm"
              >
                <option value="all">{dict.programs.filterAll}</option>
                {statuses.map((st) => (
                  <option key={st} value={st}>
                    {statusLabel(st)}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={dict.programs.emptyFilteredTitle}
          description={dict.programs.emptyFilteredBody}
          action={
            <Button
              variant="outline"
              onClick={() => {
                setCategory('all');
                setStatus('all');
              }}
            >
              {dict.programs.resetFilters}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filtered.map(({ program, asset }) => (
            <article
              key={program.id}
              className="lg:col-span-12 grid grid-cols-1 overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-xs transition-shadow duration-300 hover:shadow-md md:grid-cols-12"
            >
              <div className="md:col-span-5 p-4 sm:p-5 flex items-stretch">
                <MediaFrame
                  asset={asset}
                  locale={locale}
                  aspectClassName="aspect-[4/3] md:aspect-auto md:h-full md:min-h-[260px]"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  showPendingBadge={previewUnapproved}
                  pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
                  placeholderTitle={dict.common.placeholderFrameEyebrow}
                  placeholderNote={dict.common.placeholderFrameNote}
                  objectPosition="center 55%"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge variant="cyan" icon="none">
                      {categoryLabel(program.category)}
                    </StatusBadge>
                    <StatusBadge
                      variant={program.approvalStatus === 'approved' ? 'success' : 'warning'}
                      icon={program.approvalStatus === 'approved' ? 'check' : 'clock'}
                    >
                      {program.approvalStatus === 'approved'
                        ? statusLabel(program.status)
                        : dict.reviewMode.badgePending}
                    </StatusBadge>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                    <Link
                      href={localePath(locale, 'programs', program.slug)}
                      className="hover:text-brand transition-colors duration-150"
                    >
                      {pickText(program.title, locale)}
                    </Link>
                  </h2>

                  <p className="text-base text-ink-secondary leading-relaxed max-w-[60ch]">
                    {pickText(program.summary, locale)}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-line text-sm">
                    <div>
                      <dt className="text-xs font-semibold text-ink-muted">
                        {dict.programs.detailAudience}
                      </dt>
                      <dd className="mt-1 text-ink-secondary">
                        {pickText(program.audience, locale)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-ink-muted">
                        {dict.programs.detailDuration}
                      </dt>
                      <dd className="mt-1 text-ink-secondary inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-cyan-ink shrink-0" aria-hidden="true" />
                        <span>
                          {program.hoursVerified && program.trainingHours
                            ? dict.programs.hoursLabel.replace(
                                '{hours}',
                                String(program.trainingHours),
                              )
                            : previewUnapproved && program.trainingHours
                              ? `${dict.programs.hoursLabel.replace('{hours}', String(program.trainingHours))} (${dict.reviewMode.badgeUnverifiedMetric})`
                              : dict.programs.hoursUnverified}
                        </span>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-line">
                  <StatusBadge
                    variant={program.registrationOpen ? 'success' : 'warning'}
                    icon={program.registrationOpen ? 'check' : 'clock'}
                  >
                    {program.registrationOpen
                      ? dict.programs.registrationOpen
                      : dict.programs.registrationClosed}
                  </StatusBadge>
                  <div className="flex flex-wrap items-center gap-3">
                    <LinkButton
                      href={localePath(locale, 'programs', program.slug)}
                      variant="primary"
                      size="sm"
                    >
                      <span>{dict.common.viewDetails}</span>
                      <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                    </LinkButton>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
