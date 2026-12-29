'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import { getAlternateLocale } from '@/lib/localization/locales';
import { switchLocalePath } from '@/lib/localization/routes';
import { cn } from '@/lib/utils/cn';

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  ariaLabel: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export function LanguageSwitcher({
  locale,
  label,
  ariaLabel,
  tone = 'light',
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}`;
  const targetLocale = getAlternateLocale(locale);
  const targetHref = switchLocalePath(pathname, targetLocale);

  return (
    <Link
      href={targetHref}
      hrefLang={targetLocale}
      lang={targetLocale}
      aria-label={ariaLabel}
      className={cn(
        'alq-pressable inline-flex items-center gap-1.5 rounded-lg border px-3 min-h-9 text-sm font-medium shrink-0',
        tone === 'dark'
          ? 'border-navy-border text-ink-inverse hover:bg-navy-elevated'
          : 'border-line-strong text-ink-secondary hover:bg-stone hover:text-ink',
        className,
      )}
    >
      <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
