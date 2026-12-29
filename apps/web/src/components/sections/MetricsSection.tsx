import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getVisibleMetrics } from '@/content/registry';
import { pickText } from '@/content/types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';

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

  if (metrics.length === 0) return null;
  return (
    <Section surface="navy" spacing="default">
      <Container size="wide">
        <SectionHeading tone="dark" title={dict.home.impactHeadline} />
        <dl className="mt-10">
          {metrics.map((metric) => (
            <div key={metric.id} className="alq-rise flex flex-wrap items-baseline justify-between gap-3 border-t border-white/20 py-6">
              <dt className="text-lg text-white sm:text-2xl">{pickText(metric.label, locale)}</dt>
              <dd className="alq-ltr font-display text-5xl font-extrabold text-[#ffc233] sm:text-7xl">{metric.rawValue}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}
