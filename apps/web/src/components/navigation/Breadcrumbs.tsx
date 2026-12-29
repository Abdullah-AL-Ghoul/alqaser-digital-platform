import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import { cn } from '@/lib/utils/cn';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  locale,
  ariaLabel,
  className,
}: {
  items: BreadcrumbItem[];
  locale: Locale;
  ariaLabel: string;
  className?: string;
}) {
  const Separator = locale === 'ar' ? ChevronLeft : ChevronRight;

  return (
    <nav aria-label={ariaLabel} className={cn('text-sm text-ink-muted', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-brand underline-offset-4 hover:underline transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={cn(isLast && 'font-medium text-ink')}
                >
                  {item.label}
                </span>
              )}
              {!isLast && <Separator className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
