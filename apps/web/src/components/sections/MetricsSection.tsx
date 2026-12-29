import { ShieldCheck } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getVisibleMetrics } from '@/content/registry';
import { pickText } from '@/content/types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { MotionReveal } from '@/components/feedback/MotionReveal';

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
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-luminous/30 bg-cyan-luminous/10 text-cyan-luminous">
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {metrics.map((metric, index) => {
              const label = pickText(metric.label, locale);
              const unit = pickText(metric.unit, locale);
              return (
              <MotionReveal key={metric.id} delay={Math.min(index * 65, 195)} distance={12} className="h-full">
              <div
                className="alq-metric-card group h-full rounded-[1.35rem] border border-navy-border bg-navy-elevated p-6 sm:p-7 flex flex-col gap-3 transition-colors duration-300 hover:border-cyan-luminous/45 hover:bg-[#172a54]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-display text-4xl sm:text-[2.75rem] font-extrabold tracking-tight text-cyan-luminous alq-tabular alq-ltr">
                    {metric.rawValue}
                  </span>
                </div>
                <p className="font-semibold text-base text-ink-inverse">
                  {label}
                </p>
                {unit !== label && (
                  <p className="text-xs text-ink-inverse-muted leading-relaxed">
                    {unit}
                  </p>
                )}
                
              </div>
              </MotionReveal>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}
