import { FlaskConical } from 'lucide-react';
import type { UiDictionary } from '@/content/ar/ui';

export function DemoModeBanner({ dict }: { dict: UiDictionary }) {
  return (
    <div role="status" aria-live="polite" className="border-y border-warning-border bg-warning-bg text-warning-fg">
      <div className="mx-auto flex w-full max-w-[1600px] items-start gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-warning-border bg-surface/70">
          <FlaskConical className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold">{dict.platform.demoModeTitle}</p>
          <p className="mt-0.5 text-xs leading-relaxed">{dict.platform.demoModeBody}</p>
        </div>
      </div>
    </div>
  );
}
