import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import type { DemoApplication } from '@/mocks/platformDemoTypes';
import { PlatformStatusBadge } from '@/components/platform/PlatformStatusBadge';

export function AcceptanceEmailPreview({
  application,
  locale,
  dict,
}: {
  application: DemoApplication;
  locale: Locale;
  dict: UiDictionary;
}) {
  const activationLink = `/${locale}/activate?demoState=valid`;
  const body = dict.platform.acceptanceEmailBody
    .replace('{name}', application.fullName)
    .replace('{ref}', application.referenceCode)
    .replace('{link}', activationLink);

  return (
    <section
      aria-labelledby="acceptance-email-preview-title"
      className="space-y-5 rounded-2xl border border-warning-border bg-warning-bg/50 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 id="acceptance-email-preview-title" className="font-display text-lg font-bold text-ink">
            {dict.platform.acceptanceEmailPreviewTitle}
          </h2>
          <p className="text-sm leading-6 text-ink-secondary">
            {dict.platform.acceptanceEmailPreviewDescription}
          </p>
        </div>
        <PlatformStatusBadge tone="warning">
          {dict.platform.acceptanceEmailNotSentLabel}
        </PlatformStatusBadge>
      </div>

      <dl className="grid gap-4 rounded-xl border border-line bg-surface p-4 sm:grid-cols-2">
        <div className="min-w-0">
          <dt className="text-xs font-semibold text-ink-muted">{dict.platform.acceptanceEmailRecipientLabel}</dt>
          <dd className="mt-1 break-all text-sm font-semibold text-ink" dir="ltr">{application.email}</dd>
        </div>
        <div className="min-w-0">
          <dt className="text-xs font-semibold text-ink-muted">{dict.platform.acceptanceEmailSubjectLabel}</dt>
          <dd className="mt-1 text-sm font-semibold text-ink">{dict.platform.acceptanceEmailSubject}</dd>
        </div>
      </dl>

      <div className="space-y-2 rounded-xl border border-line bg-surface p-4">
        <p className="whitespace-pre-wrap text-sm leading-7 text-ink-secondary">{body}</p>
        <div className="border-t border-line pt-3">
          <p className="mb-1 text-xs font-semibold text-ink-muted">
            {dict.platform.acceptanceEmailActivationLinkLabel}
          </p>
          <code className="block break-all rounded-lg bg-canvas px-3 py-2 text-xs text-ink" dir="ltr">
            {activationLink}
          </code>
        </div>
      </div>
    </section>
  );
}
