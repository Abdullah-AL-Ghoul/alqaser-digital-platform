import Image from 'next/image';
import type { Locale } from '@alqaser/contracts';
import { cn } from '@/lib/utils/cn';

interface BrandLogoProps {
  locale: Locale;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'dark' | 'light';
  showWordmark?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 36,
  md: 42,
  lg: 54,
} as const;

export function BrandLogo({
  locale,
  size = 'md',
  tone = 'dark',
  showWordmark = true,
  className,
}: BrandLogoProps) {
  const px = SIZE_MAP[size];
  const name = locale === 'ar' ? 'مساحة القصر التعليمية' : 'Alqaser Educational Space';
  const sub = locale === 'ar' ? 'غزة، فلسطين' : 'Gaza, Palestine';

  return (
    <span className={cn('inline-flex items-center gap-3 shrink-0', className)}>
      <span
        className="relative inline-flex shrink-0 items-center justify-center rounded-full ring-1 ring-line/70 overflow-hidden bg-surface"
        style={{ width: px, height: px }}
      >
        <Image
          src="/images/alqaser/logo-256.webp"
          alt={showWordmark ? '' : name}
          width={px}
          height={px}
          className="h-full w-full object-contain"
          priority={size !== 'sm'}
        />
      </span>
      {showWordmark && (
        <span className="flex flex-col leading-tight">
          <span
            className={cn(
              'font-display font-bold tracking-tight',
              size === 'sm' ? 'text-sm' : 'text-[15px]',
              tone === 'light' ? 'text-ink-inverse' : 'text-ink',
            )}
          >
            {name}
          </span>
          <span
            className={cn(
              'text-[11px] font-medium mt-0.5',
              tone === 'light' ? 'text-ink-inverse-muted' : 'text-ink-muted',
            )}
          >
            {sub}
          </span>
        </span>
      )}
    </span>
  );
}
