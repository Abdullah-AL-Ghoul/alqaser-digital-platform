import type { Locale } from '@alqaser/contracts';

/**
 * Uses Western Arabic numerals (0-9) consistently for modern clarity and tabular alignment.
 */
export function formatNumber(value: number, locale: Locale): string {
  const tag = locale === 'ar' ? 'ar-PS-u-nu-latn' : 'en-US';
  return new Intl.NumberFormat(tag).format(value);
}

/**
 * Formats an ISO UTC timestamp using the tentative institutional timezone note (Asia/Gaza)
 * until D-05 is formally signed off.
 */
export function formatDate(
  isoDate: string,
  locale: Locale,
  timeZone = 'Asia/Gaza',
): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  const tag = locale === 'ar' ? 'ar-PS-u-nu-latn' : 'en-GB';
  return new Intl.DateTimeFormat(tag, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone,
  }).format(date);
}
