import * as React from 'react';
import { AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  meta?: React.ReactNode;
  children: (controlProps: {
    id: string;
    'aria-invalid': boolean | undefined;
    'aria-describedby': string | undefined;
    required: boolean | undefined;
  }) => React.ReactNode;
}

export function FormField({
  id,
  label,
  required,
  hint,
  error,
  meta,
  children,
}: FormFieldProps) {
  const hintId = hint && !error ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
          {required && (
            <span className="ms-1 text-danger-fg" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {meta && <span className="text-xs text-ink-muted alq-tabular">{meta}</span>}
      </div>
      {children({
        id,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': describedBy,
        required: required || undefined,
      })}
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-muted leading-relaxed">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="inline-flex items-start gap-1.5 text-xs font-medium text-danger-fg leading-relaxed"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const CONTROL_BASE =
  'w-full rounded-lg border bg-surface px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted/80 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 disabled:bg-stone disabled:cursor-not-allowed';

export const TextInput = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }
>(({ hasError, className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      CONTROL_BASE,
      'min-h-11',
      hasError ? 'border-danger-fg bg-danger-bg/30' : 'border-line-strong hover:border-ink/45',
      className,
    )}
    {...props}
  />
));
TextInput.displayName = 'TextInput';

export const TextArea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }
>(({ hasError, className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      CONTROL_BASE,
      'min-h-28 resize-y leading-relaxed',
      hasError ? 'border-danger-fg bg-danger-bg/30' : 'border-line-strong hover:border-ink/45',
      className,
    )}
    {...props}
  />
));
TextArea.displayName = 'TextArea';

export const SelectField = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement> & { hasError?: boolean }
>(({ hasError, className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      CONTROL_BASE,
      'min-h-11 cursor-pointer',
      hasError ? 'border-danger-fg bg-danger-bg/30' : 'border-line-strong hover:border-ink/45',
      className,
    )}
    {...props}
  >
    {children}
  </select>
));
SelectField.displayName = 'SelectField';

interface CheckboxFieldProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: React.ReactNode;
  error?: string;
  disabled?: boolean;
}

export function CheckboxField({
  id,
  checked,
  onChange,
  label,
  error,
  disabled,
}: CheckboxFieldProps) {
  const errorId = error ? `${id}-error` : undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-start gap-3">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 h-5 w-5 shrink-0 rounded border-line-strong accent-brand cursor-pointer disabled:cursor-not-allowed"
        />
        <label htmlFor={id} className="text-sm text-ink-secondary leading-relaxed cursor-pointer">
          {label}
        </label>
      </div>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="inline-flex items-start gap-1.5 text-xs font-medium text-danger-fg ps-8"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
