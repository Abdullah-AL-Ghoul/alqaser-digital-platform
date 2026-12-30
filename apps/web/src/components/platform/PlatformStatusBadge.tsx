import type { ReactNode } from 'react';
import { cn } from '@/lib/utils/cn';

export function PlatformStatusBadge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'success' | 'warning' | 'danger' }) {
  return <span className={cn('inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold leading-none', tone === 'neutral' && 'border-line-strong bg-stone/70 text-ink-secondary', tone === 'success' && 'border-success-border bg-success-bg text-success-fg', tone === 'warning' && 'border-warning-border bg-warning-bg text-warning-fg', tone === 'danger' && 'border-danger-border bg-danger-bg text-danger-fg')}>{children}</span>;
}
