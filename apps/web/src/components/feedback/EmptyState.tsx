import { FortressCrestRule } from '@/components/brand/FortressMotif';
import { cn } from '@/lib/utils/cn';

interface EmptyStateProps {
  title: string;
  titleAs?: 'h2' | 'h3';
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
  tone?: 'light' | 'dark';
}

export function EmptyState({
  title,
  titleAs = 'h3',
  description,
  action,
  icon,
  className,
  tone = 'light',
}: EmptyStateProps) {
  const TitleTag = titleAs;

  return (
    <div
      className={cn(
        'rounded-2xl border p-8 sm:p-10 md:p-12 flex flex-col items-start gap-4',
        tone === 'dark'
          ? 'bg-navy-elevated border-navy-border text-ink-inverse'
          : 'bg-surface border-line text-ink shadow-xs',
        className,
      )}
    >
      <div className="flex items-center gap-3">
        {icon ?? <FortressCrestRule className={tone === 'dark' ? 'text-cyan-luminous' : 'text-cyan-ink'} />}
      </div>
      <TitleTag className={cn('font-display text-xl sm:text-2xl font-bold', tone === 'dark' ? 'text-ink-inverse' : 'text-ink')}>
        {title}
      </TitleTag>
      <p className={cn('max-w-[54ch] text-base leading-relaxed', tone === 'dark' ? 'text-ink-inverse-muted' : 'text-ink-secondary')}>
        {description}
      </p>
      {action && <div className="pt-2 flex flex-wrap gap-3">{action}</div>}
    </div>
  );
}
