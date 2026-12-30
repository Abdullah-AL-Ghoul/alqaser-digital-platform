import type { ReactNode } from 'react';

export function PlatformPageHeader({ eyebrow, title, description, actions }: { eyebrow: string; title: string; description?: string; actions?: ReactNode }) {
  return (
    <header className="mb-8 flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-cyan-ink">{eyebrow}</p>
        <h1 className="font-display text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-secondary sm:text-base">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
