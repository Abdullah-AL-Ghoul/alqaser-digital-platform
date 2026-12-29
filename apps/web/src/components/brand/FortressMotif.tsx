import { cn } from '@/lib/utils/cn';

/**
 * Restrained architectural divider inspired by the fortress battlements (شرفات القصر)
 * in the official Alqaser crest. Used sparingly as an authentic brand signature.
 */
export function FortressDivider({
  className,
  tone = 'light',
}: {
  className?: string;
  tone?: 'light' | 'dark';
}) {
  return (
    <div
      aria-hidden="true"
      className={cn('w-full overflow-hidden flex items-center justify-start gap-2', className)}
    >
      <svg
        width="84"
        height="12"
        viewBox="0 0 84 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          'shrink-0',
          tone === 'dark' ? 'text-cyan-luminous' : 'text-brand',
        )}
      >
        <path
          d="M0 10H10V4H18V10H26V2H36V10H46V4H54V10H62V2H72V10H84"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
        />
      </svg>
      <span
        className={cn(
          'h-px flex-1',
          tone === 'dark' ? 'bg-navy-border' : 'bg-line',
        )}
      />
    </div>
  );
}

/**
 * Compact 3-star + crown-notch geometric accent used on editorial empty states and section anchors.
 */
export function FortressCrestRule({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="48"
      height="16"
      viewBox="0 0 48 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('text-cyan-ink', className)}
    >
      <path
        d="M2 14H10V8H18V14H24V2H30V14H38V8H46V14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}
