import Image from 'next/image';
import { ImageOff } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { MediaAssetRecord } from '@/content/types';
import { pickText } from '@/content/types';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { FortressCrestRule } from '@/components/brand/FortressMotif';
import { cn } from '@/lib/utils/cn';

interface MediaFrameProps {
  asset: MediaAssetRecord | null;
  locale: Locale;
  aspectClassName?: string;
  sizes: string;
  priority?: boolean;
  showCaption?: boolean;
  captionPlacement?: 'below' | 'overlay';
  categoryLabel?: string;
  showPendingBadge?: boolean;
  pendingBadgeLabel?: string;
  placeholderTitle: string;
  placeholderNote: string;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Renders an authentic, registry-backed institutional image. The registry supplies
 * localized alternative text, the approved caption, and an optional crop focal point.
 */
export function MediaFrame({
  asset,
  locale,
  aspectClassName = 'aspect-[16/10]',
  sizes,
  priority = false,
  showCaption = false,
  captionPlacement = 'below',
  categoryLabel,
  showPendingBadge = false,
  pendingBadgeLabel,
  placeholderTitle,
  placeholderNote,
  objectPosition,
  className,
  imgClassName,
}: MediaFrameProps) {
  if (!asset) {
    return (
      <div
        className={cn(
          'relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-line bg-stone-warm p-6 alq-paper-grid sm:p-8',
          aspectClassName,
          className,
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <FortressCrestRule className="text-cyan-ink" />
          <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface/90 px-2.5 py-1 text-[11px] font-semibold text-ink-muted">
            <ImageOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'ar' ? 'من أرشيف القصر' : 'From the Alqaser archive'}</span>
          </span>
        </div>
        <div className="mt-auto max-w-sm pt-8">
          <p className="font-display text-base font-semibold text-ink sm:text-lg">
            {placeholderTitle}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            {placeholderNote}
          </p>
        </div>
      </div>
    );
  }

  return (
    <figure className={cn('group relative w-full', className)} data-photo-asset={asset.id}>
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-[1.65rem] border border-line/80 bg-stone shadow-[0_24px_80px_-38px_rgba(11,23,54,0.42)]',
          aspectClassName,
        )}
      >
        <Image
          src={asset.webpSrc}
          alt={pickText(asset.alt, locale)}
          fill
          sizes={sizes}
          priority={priority}
          fetchPriority={priority ? 'high' : undefined}
          className={cn('object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]', imgClassName)}
          style={{ objectPosition: objectPosition ?? asset.focalPoint ?? 'center center' }}
        />

        {showPendingBadge && pendingBadgeLabel && asset.approvalStatus !== 'approved' && (
          <div
            className={cn(
              'absolute inset-x-3 flex justify-start',
              captionPlacement === 'overlay' ? 'top-3' : 'bottom-3',
            )}
          >
            <StatusBadge variant="warning" icon="clock" className="bg-warning-bg/95 shadow-sm backdrop-blur-sm">
              {pendingBadgeLabel}
            </StatusBadge>
          </div>
        )}
      </div>

      {captionPlacement === 'overlay' && (categoryLabel || (showCaption && asset.caption)) && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 rounded-b-[1.65rem] bg-linear-to-t from-[#101a4f]/95 via-[#101a4f]/55 to-transparent px-5 pb-5 pt-16 sm:px-6 sm:pb-6 sm:pt-20">
          {categoryLabel && (
            <p className="text-[11px] font-bold tracking-[0.16em] text-[#ffc233] sm:text-xs">
              {categoryLabel}
            </p>
          )}
          {showCaption && asset.caption && (
            <p className="max-w-[42ch] text-sm font-semibold leading-relaxed text-white sm:text-base">
              {pickText(asset.caption, locale)}
            </p>
          )}
        </figcaption>
      )}

      {captionPlacement === 'below' && showCaption && asset.caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
          {pickText(asset.caption, locale)}
        </figcaption>
      )}
    </figure>
  );
}
