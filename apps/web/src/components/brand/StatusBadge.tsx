import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  ShieldAlert,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type BadgeVariant = 'neutral' | 'brand' | 'cyan' | 'success' | 'warning' | 'danger' | 'info' | 'inverse';

interface StatusBadgeProps {
  variant?: BadgeVariant;
  icon?: 'check' | 'clock' | 'warning' | 'info' | 'shield' | 'none';
  children: React.ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-stone text-ink-secondary border-line',
  brand: 'bg-brand-soft text-brand border-info-border',
  cyan: 'bg-cyan-soft text-cyan-ink border-cyan-ink/25',
  success: 'bg-success-bg text-success-fg border-success-border',
  warning: 'bg-warning-bg text-warning-fg border-warning-border',
  danger: 'bg-danger-bg text-danger-fg border-danger-border',
  info: 'bg-info-bg text-info-fg border-info-border',
  inverse: 'bg-navy-elevated text-cyan-luminous border-navy-border',
};

export function StatusBadge({
  variant = 'neutral',
  icon = 'none',
  children,
  className,
}: StatusBadgeProps) {
  const IconComp =
    icon === 'check'
      ? CheckCircle2
      : icon === 'clock'
        ? Clock
        : icon === 'warning'
          ? AlertTriangle
          : icon === 'info'
            ? Info
            : icon === 'shield'
              ? ShieldAlert
              : null;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-semibold leading-none whitespace-nowrap',
        VARIANT_CLASSES[variant],
        className,
      )}
    >
      {IconComp && <IconComp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
