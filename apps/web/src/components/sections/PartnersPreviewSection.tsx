import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getVisiblePartners } from '@/content/registry';
import { pickText } from '@/content/types';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';

export function PartnersPreviewSection({
  locale,
  dict,
  previewUnapproved,
}: {
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const partners = getVisiblePartners(previewUnapproved);

  if (partners.length === 0) return null;
  return (
    <Section surface="canvas" spacing="default">
      <Container size="wide">
        <SectionHeading eyebrow={dict.home.partnersEyebrow} title={dict.home.partnersHeadline} />
        <ul className="mt-10">
          {partners.map((partner) => (
            <li key={partner.id} className="grid gap-2 border-t border-line py-6 md:grid-cols-2">
              <h3 className="font-display text-xl font-bold text-ink">{pickText(partner.name, locale)}</h3>
              <p className="text-ink-secondary">{pickText(partner.relationshipSummary, locale)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
