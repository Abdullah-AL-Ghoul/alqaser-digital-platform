import * as React from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'destructive'
  | 'inverse';

export type ButtonSize = 'sm' | 'md' | 'lg';

const BASE =
  'alq-pressable inline-flex items-center justify-center gap-2 font-semibold select-none cursor-pointer disabled:cursor-not-allowed disabled:opacity-55 disabled:pointer-events-none aria-disabled:opacity-55 aria-disabled:pointer-events-none rounded-lg whitespace-nowrap';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-brand text-white border border-brand hover:bg-brand-hover hover:border-brand-hover shadow-xs',
  secondary:
    'bg-navy text-ink-inverse border border-navy hover:bg-navy-elevated shadow-xs',
  outline:
    'bg-transparent text-ink border border-line-strong hover:bg-surface hover:border-ink/40',
  ghost:
    'bg-transparent text-ink-secondary border border-transparent hover:bg-stone hover:text-ink',
  link:
    'bg-transparent text-brand border-transparent underline-offset-4 hover:underline px-0 py-0 h-auto rounded-sm',
  destructive:
    'bg-danger-fg text-white border border-danger-fg hover:bg-danger-fg/90 shadow-xs',
  inverse:
    'bg-cyan-luminous text-navy border border-cyan-luminous hover:bg-white hover:border-white shadow-xs',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3.5 text-sm',
  md: 'min-h-11 px-5 text-[15px]',
  lg: 'min-h-12 px-6 text-base',
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      disabled,
      className,
      children,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(
          BASE,
          VARIANT_CLASSES[variant],
          variant !== 'link' && SIZE_CLASSES[size],
          fullWidth && 'w-full',
          className,
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
        {children}
      </button>
    );
  },
);
Button.displayName = 'Button';

export interface LinkButtonProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  external?: boolean;
}

export function LinkButton({
  href,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  external = false,
  className,
  children,
  ...props
}: LinkButtonProps) {
  const classes = cn(
    BASE,
    VARIANT_CLASSES[variant],
    variant !== 'link' && SIZE_CLASSES[size],
    fullWidth && 'w-full',
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'outline' | 'ghost' | 'inverse';
  size?: 'sm' | 'md';
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, variant = 'outline', size = 'md', className, children, type = 'button', ...props }, ref) => {
    const tone =
      variant === 'outline'
        ? 'bg-surface/90 text-ink border border-line hover:bg-stone hover:border-line-strong'
        : variant === 'inverse'
          ? 'bg-navy-elevated/90 text-ink-inverse border border-navy-border hover:bg-white/15'
          : 'bg-transparent text-ink-secondary border border-transparent hover:bg-stone hover:text-ink';

    const dims = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';

    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        title={label}
        className={cn(
          'alq-pressable inline-flex items-center justify-center rounded-lg shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
          tone,
          dims,
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);
IconButton.displayName = 'IconButton';
