import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import { cn } from '@/lib/utils/cn';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  makeHref: (page: number) => string;
  locale: Locale;
  previousLabel: string;
  nextLabel: string;
  ariaLabel: string;
}

export function Pagination({
  currentPage,
  totalPages,
  makeHref,
  locale,
  previousLabel,
  nextLabel,
  ariaLabel,
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const isRtl = locale === 'ar';
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label={ariaLabel} className="mt-10 flex items-center justify-center gap-2">
      {currentPage > 1 && (
        <Link
          href={makeHref(currentPage - 1)}
          className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-line-strong bg-surface px-3.5 text-sm font-medium text-ink hover:bg-stone"
        >
          <PrevIcon className="h-4 w-4" aria-hidden="true" />
          <span>{previousLabel}</span>
        </Link>
      )}
      <ul className="flex items-center gap-1">
        {pages.map((page) => {
          const active = page === currentPage;
          return (
            <li key={page}>
              <Link
                href={makeHref(page)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-medium alq-tabular',
                  active
                    ? 'border-brand bg-brand text-white'
                    : 'border-line bg-surface text-ink-secondary hover:bg-stone',
                )}
              >
                {page}
              </Link>
            </li>
          );
        })}
      </ul>
      {currentPage < totalPages && (
        <Link
          href={makeHref(currentPage + 1)}
          className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-line-strong bg-surface px-3.5 text-sm font-medium text-ink hover:bg-stone"
        >
          <span>{nextLabel}</span>
          <NextIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
