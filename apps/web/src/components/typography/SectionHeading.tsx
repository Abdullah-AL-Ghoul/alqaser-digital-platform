import { cn } from '@/lib/utils/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  as?: 'h1' | 'h2' | 'h3';
  tone?: 'light' | 'dark';
  align?: 'start' | 'center';
  className?: string;
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  as = 'h2',
  tone = 'light',
  align = 'start',
  className,
  action,
}: SectionHeadingProps) {
  const Tag = as;
  const headingSize =
    as === 'h1'
      ? 'text-[clamp(2rem,4.4vw,3.5rem)] font-bold'
      : as === 'h2'
        ? 'text-[clamp(1.65rem,3vw,2.4rem)] font-bold'
        : 'text-xl sm:text-2xl font-semibold';

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        action && 'md:flex-row md:items-end md:justify-between',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && (
          <div
            className={cn(
              'mb-3 inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide',
              tone === 'dark' ? 'text-cyan-luminous' : 'text-cyan-ink',
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                'h-[2px] w-6 rounded-full',
                tone === 'dark' ? 'bg-cyan-luminous' : 'bg-cyan-ink',
              )}
            />
            <span>{eyebrow}</span>
          </div>
        )}
        <Tag
          className={cn(
            'font-display',
            headingSize,
            tone === 'dark' ? 'text-ink-inverse' : 'text-ink',
          )}
        >
          {title}
        </Tag>
        {description && (
          <p
            className={cn(
              'mt-4 text-base sm:text-[17px] leading-relaxed max-w-[58ch]',
              tone === 'dark' ? 'text-ink-inverse-muted' : 'text-ink-secondary',
              align === 'center' && 'mx-auto',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
