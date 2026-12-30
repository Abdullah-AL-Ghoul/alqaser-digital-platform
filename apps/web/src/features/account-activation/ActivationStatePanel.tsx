import type { UiDictionary } from '@/content/ar/ui';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';

export type ActivationDemoState = 'valid' | 'expired' | 'invalid' | 'used' | 'placeholder';

const STATE_COPY = {
  valid: ['activationStateValidTitle', 'activationStateValidBody'],
  expired: ['activationStateExpiredTitle', 'activationStateExpiredBody'],
  invalid: ['activationStateInvalidTitle', 'activationStateInvalidBody'],
  used: ['activationStateUsedTitle', 'activationStateUsedBody'],
  placeholder: ['activationStatePlaceholderTitle', 'activationStatePlaceholderBody'],
} as const;

export function ActivationStatePanel({
  state,
  dict,
}: {
  state: ActivationDemoState;
  dict: UiDictionary;
}) {
  const [titleKey, bodyKey] = STATE_COPY[state];
  return (
    <section className="space-y-3 rounded-2xl border border-warning-border bg-warning-bg/40 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold text-ink-muted">{dict.platform.activationStateTitle}</p>
        <PlatformStatusBadge tone="warning">{dict.platform.activationPreviewOnly}</PlatformStatusBadge>
      </div>
      <h2 className="font-display text-lg font-bold text-ink">{dict.platform[titleKey]}</h2>
      <p className="text-sm leading-7 text-ink-secondary">{dict.platform[bodyKey]}</p>
    </section>
  );
}
