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
  showPendingBadge?: boolean;
  pendingBadgeLabel?: string;
  placeholderTitle: string;
  placeholderNote: string;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
}

/**
 * Renders an authentic photograph from the institution’s previously published source material
 * via next/image, with a branded fallback only when an asset is unavailable.
 */
export function MediaFrame({
  asset,
  locale,
  aspectClassName = 'aspect-[16/10]',
  sizes,
  priority = false,
  showCaption = false,
  showPendingBadge = false,
  pendingBadgeLabel,
  placeholderTitle,
  placeholderNote,
  objectPosition = 'center center',
  className,
  imgClassName,
}: MediaFrameProps) {
  if (!asset) {
    return (
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-2xl border border-line bg-stone-warm alq-paper-grid flex flex-col justify-between p-6 sm:p-8',
          aspectClassName,
          className,
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <FortressCrestRule className="text-cyan-ink" />
          <span className="inline-flex items-center gap-1.5 rounded-md bg-surface/90 border border-line px-2.5 py-1 text-[11px] font-semibold text-ink-muted">
            <ImageOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{locale === 'ar' ? 'من أرشيف القصر' : 'From the Alqaser archive'}</span>
          </span>
        </div>
        <div className="max-w-sm mt-auto pt-8">
          <p className="font-display text-base sm:text-lg font-semibold text-ink">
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
    <figure className={cn('w-full', className)}>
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
          className={cn('object-cover transition-transform duration-700 ease-out', imgClassName)}
          style={{ objectPosition }}
        />
        {showPendingBadge && pendingBadgeLabel && asset.approvalStatus !== 'approved' && (
          <div className="absolute inset-x-3 bottom-3 flex justify-start">
            <StatusBadge variant="warning" icon="clock" className="shadow-sm bg-warning-bg/95 backdrop-blur-sm">
              {pendingBadgeLabel}
            </StatusBadge>
          </div>
        )}
      </div>
      {showCaption && asset.caption && (
        <figcaption className="mt-2.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
          {pickText(asset.caption, locale)}
        </figcaption>
      )}
    </figure>
  );
}
