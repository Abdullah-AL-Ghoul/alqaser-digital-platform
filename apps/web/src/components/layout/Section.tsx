import { cn } from '@/lib/utils/cn';

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  surface?: 'canvas' | 'surface' | 'stone' | 'navy';
  spacing?: 'compact' | 'default' | 'spacious';
  className?: string;
  bordered?: boolean;
}

export function Section({
  id,
  children,
  surface = 'canvas',
  spacing = 'default',
  className,
  bordered = false,
}: SectionProps) {
  const surfaceClasses =
    surface === 'surface'
      ? 'bg-surface text-ink'
      : surface === 'stone'
        ? 'bg-stone-warm text-ink'
        : surface === 'navy'
          ? 'bg-navy text-ink-inverse dark-surface'
          : 'bg-canvas text-ink';

  const spacingClasses =
    spacing === 'compact'
      ? 'py-12 md:py-16'
      : spacing === 'spacious'
        ? 'py-20 md:py-28'
        : 'py-16 md:py-24';

  return (
    <section
      id={id}
      className={cn(
        surfaceClasses,
        spacingClasses,
        bordered && (surface === 'navy' ? 'border-y border-navy-border' : 'border-y border-line'),
        className,
      )}
    >
      {children}
    </section>
  );
}
