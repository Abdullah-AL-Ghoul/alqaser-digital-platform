import { Eye } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import type { UiDictionary } from '@/content/ar/ui';

export function ReviewModeBanner({ dict }: { dict: UiDictionary }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-warning-bg border-b border-warning-border text-warning-fg"
    >
      <Container className="py-2.5 flex items-start sm:items-center gap-2.5 text-xs sm:text-[13px]">
        <Eye className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="font-semibold me-1.5">{dict.reviewMode.bannerTitle}:</strong>
          <span>{dict.reviewMode.bannerBody}</span>
        </p>
      </Container>
    </div>
  );
}
