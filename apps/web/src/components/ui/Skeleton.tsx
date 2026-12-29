import { cn } from '@/lib/utils/cn';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-lg bg-stone border border-line/60', className)}
    />
  );
}

export function PageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8 py-16 space-y-10" aria-busy="true">
      <div className="space-y-4 max-w-2xl">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-6 w-4/5" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Skeleton className="h-64 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    </div>
  );
}
