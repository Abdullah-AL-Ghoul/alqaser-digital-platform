'use client';

import * as React from 'react';
import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryItemDto, Locale } from '@alqaser/contracts';
import type { MediaAssetRecord } from '@/content/types';
import { pickText } from '@/content/types';
import type { UiDictionary } from '@/content/ar/ui';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { EmptyState } from '@/components/feedback/EmptyState';
import { cn } from '@/lib/utils/cn';
import { MotionReveal } from '@/components/feedback/MotionReveal';

export interface ResolvedGalleryEntry {
  item: GalleryItemDto;
  asset: MediaAssetRecord;
}

export function GalleryClient({
  entries,
  locale,
  dict,
  previewUnapproved,
}: {
  entries: ResolvedGalleryEntry[];
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const touchStartX = React.useRef<number | null>(null);
  const isRtl = locale === 'ar';

  const categories = React.useMemo(() => {
    const present = new Set(entries.map((e) => e.item.category));
    const ordered: { id: string; label: string }[] = [
      { id: 'all', label: dict.gallery.filterAll },
      { id: 'space', label: dict.gallery.catSpace },
      { id: 'study', label: dict.gallery.catStudy },
      { id: 'training', label: dict.gallery.catTraining },
      { id: 'events', label: dict.gallery.catEvents },
      { id: 'team', label: dict.gallery.catTeam },
      { id: 'partnerships', label: dict.gallery.catPartnerships },
    ];
    return ordered.filter((c) => c.id === 'all' || present.has(c.id as GalleryItemDto['category']));
  }, [entries, dict.gallery]);

  const filtered = React.useMemo(
    () =>
      selectedCategory === 'all'
        ? entries
        : entries.filter((e) => e.item.category === selectedCategory),
    [entries, selectedCategory],
  );

  const activeEntry = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  const goPrev = React.useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);

  const goNext = React.useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % filtered.length));
  }, [filtered.length]);

  React.useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (isRtl) goPrev();
        else goNext();
      } else if (e.key === 'ArrowLeft') {
        if (isRtl) goNext();
        else goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isRtl, goPrev, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || filtered.length <= 1) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 48) return;
    if (deltaX > 0) {
      if (isRtl) goNext();
      else goPrev();
    } else {
      if (isRtl) goPrev();
      else goNext();
    }
  };

  if (entries.length === 0) {
    return (
      <EmptyState
        title={dict.gallery.emptyTitle}
        description={dict.gallery.emptyBody}
      />
    );
  }

  return (
    <div>
      {categories.length > 2 && (
        <div
          role="group"
          aria-label={dict.gallery.filterGroupAria}
          className="mb-8 flex flex-wrap gap-2"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setActiveIndex(null);
                }}
                className={cn(
                  'alq-pressable min-h-10 rounded-full border px-4 text-sm font-semibold cursor-pointer transition-colors',
                  active
                    ? 'bg-navy text-ink-inverse border-navy shadow-xs'
                    : 'bg-surface text-ink-secondary border-line-strong hover:bg-gold-soft/60 hover:border-gold/70 hover:text-navy',
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

      <p aria-live="polite" className="mb-5 text-sm font-semibold text-ink-muted">
        {dict.gallery.resultCount.replace('{count}', String(filtered.length))}
      </p>

      <div
        key={selectedCategory}
        className="alq-filter-fade grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
      >
        {filtered.map((entry, idx) => {
          const alt = pickText(entry.item.alt, locale);
          const ratioClass =
            entry.asset.height > entry.asset.width
              ? 'aspect-[3/4]'
              : entry.asset.width / entry.asset.height > 1.6
                ? 'aspect-[16/9]'
                : 'aspect-[4/3]';

          return (
            <MotionReveal
              key={entry.item.id}
              delay={Math.min(idx * 55, 220)}
              distance={12}
              className="h-full w-full"
            >
              <figure className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-surface shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-md">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={dict.gallery.openLightboxAria.replace('{alt}', alt)}
                  className={cn(
                    'relative block w-full overflow-hidden bg-stone cursor-pointer text-start focus-visible:outline-2 focus-visible:outline-offset-[-3px]',
                    ratioClass,
                  )}
                >
                  <Image
                    src={entry.asset.webpSrc}
                    alt={alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectPosition: entry.asset.focalPoint ?? 'center center' }}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-x-3 top-3 flex justify-end opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-navy/85 text-white backdrop-blur-xs shadow-sm">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </span>
                </button>
                <figcaption className="flex-1 p-4 sm:p-5 space-y-2">
                  <p className="text-[11px] font-bold tracking-[0.12em] text-gold-ink">
                    {categories.find((category) => category.id === entry.item.category)?.label ?? entry.item.category}
                  </p>
                  {entry.item.caption && (
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {pickText(entry.item.caption, locale)}
                    </p>
                  )}
                  {previewUnapproved && entry.item.approvalStatus !== 'approved' && (
                    <div className="space-y-1.5">
                      <StatusBadge variant="warning" icon="clock">
                        {entry.item.permissionStatus === 'pending_third_party_rights'
                          ? dict.reviewMode.badgeRightsPending
                          : dict.reviewMode.badgeConsentPending}
                      </StatusBadge>
                      <p className="text-xs text-ink-muted leading-relaxed">
                        {locale === 'ar' ? entry.asset.reviewNoteAr : entry.asset.reviewNoteEn}
                      </p>
                    </div>
                  )}
                </figcaption>
              </figure>
            </MotionReveal>
          );
        })}
      </div>

      <Dialog.Root
        open={activeEntry !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="alq-lightbox-overlay fixed inset-0 z-[80] bg-navy/92 backdrop-blur-sm" />
          <Dialog.Content
            dir={isRtl ? 'rtl' : 'ltr'}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="alq-lightbox-content fixed inset-0 z-[90] flex flex-col justify-between p-4 sm:p-6 md:p-8 focus:outline-none"
          >
            {activeEntry && activeIndex !== null && (
              <>
                <div className="flex items-center justify-between gap-4 text-ink-inverse">
                  <Dialog.Title className="text-sm font-semibold alq-tabular text-gold">
                    {dict.gallery.lightboxCounter
                      .replace('{current}', String(activeIndex + 1))
                      .replace('{total}', String(filtered.length))}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label={dict.gallery.lightboxClose}
                      className="alq-pressable inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-border bg-navy-elevated text-ink-inverse hover:bg-white/15 cursor-pointer"
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="relative flex-1 my-4 min-h-0 flex items-center justify-center w-full">
                  <div className="relative w-full max-w-5xl h-[64dvh] sm:h-[72dvh]">
                    <Image
                      key={activeEntry.item.id}
                      src={activeEntry.asset.webpSrc}
                      alt={pickText(activeEntry.item.alt, locale)}
                      fill
                      sizes="(max-width: 1024px) 95vw, 1024px"
                      className="alq-filter-fade object-contain"
                      priority
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-ink-inverse max-w-5xl w-full mx-auto">
                  <div className="space-y-1">
                    <Dialog.Description className="text-sm sm:text-base text-ink-inverse">
                      {activeEntry.item.caption
                        ? pickText(activeEntry.item.caption, locale)
                        : pickText(activeEntry.item.alt, locale)}
                    </Dialog.Description>
                    {previewUnapproved && activeEntry.item.approvalStatus !== 'approved' && (
                      <p className="text-xs text-gold">
                        {locale === 'ar'
                          ? activeEntry.asset.reviewNoteAr
                          : activeEntry.asset.reviewNoteEn}
                      </p>
                    )}
                  </div>
                  {filtered.length > 1 && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label={dict.gallery.lightboxPrev}
                        className="alq-pressable inline-flex h-11 items-center gap-1.5 rounded-xl border border-navy-border bg-navy-elevated px-4 text-sm font-medium text-ink-inverse hover:bg-white/15 cursor-pointer"
                      >
                        {isRtl ? (
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{dict.common.previous}</span>
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label={dict.gallery.lightboxNext}
                        className="alq-pressable inline-flex h-11 items-center gap-1.5 rounded-xl border border-navy-border bg-navy-elevated px-4 text-sm font-medium text-ink-inverse hover:bg-white/15 cursor-pointer"
                      >
                        <span>{dict.common.next}</span>
                        {isRtl ? (
                          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
