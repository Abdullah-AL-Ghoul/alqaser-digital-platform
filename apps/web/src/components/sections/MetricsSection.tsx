import { ShieldCheck } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getVisibleMetrics } from '@/content/registry';
import { pickText } from '@/content/types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { AnimatedCounter } from '@/components/feedback/AnimatedCounter';

export function MetricsSection({
  locale,
  dict,
  previewUnapproved,
}: {
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const metrics = getVisibleMetrics(previewUnapproved);

  return (
    <Section surface="navy" spacing="default" bordered>
      <Container size="wide" className="space-y-10">
        <SectionHeading
          tone="dark"
          eyebrow={dict.home.impactEyebrow}
          title={dict.home.impactHeadline}
          description={
            metrics.length > 0 ? dict.home.impactPreviewNote : dict.home.impactPendingBody
          }
        />

        {metrics.length === 0 ? (
          <div className="rounded-2xl border border-navy-border bg-navy-elevated p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="font-display text-lg font-bold text-ink-inverse">
                {dict.home.impactPendingTitle}
              </p>
              <p className="text-sm text-ink-inverse-muted leading-relaxed max-w-2xl">
                {dict.home.impactPendingBody}
              </p>
            </div>
          </div>
        ) : (
          <dl>
            {metrics.map((metric) => (
              <div key={metric.id} className="flex flex-wrap items-baseline justify-between gap-3 border-t border-white/20 py-6">
                <dt className="text-lg text-white sm:text-2xl">{pickText(metric.label, locale)}</dt>
                <dd className="font-display text-5xl font-extrabold text-gold sm:text-7xl">
                  <AnimatedCounter rawValue={metric.rawValue} className="alq-tabular alq-ltr" />
                </dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </Section>
  );
}
