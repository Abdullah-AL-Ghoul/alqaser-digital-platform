import { ArrowUpLeft, ArrowUpRight, Handshake } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getVisiblePartners } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { EmptyState } from '@/components/feedback/EmptyState';
import { LinkButton } from '@/components/buttons/Button';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { MotionReveal } from '@/components/feedback/MotionReveal';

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
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <Section surface="canvas" spacing="default" bordered>
      <Container size="wide" className="space-y-10">
        <SectionHeading
          eyebrow={dict.home.partnersEyebrow}
          title={dict.home.partnersHeadline}
          action={
            <LinkButton href={localePath(locale, 'partners')} variant="outline" size="sm">
              <span>{dict.home.partnersCta}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          }
        />

        {partners.length === 0 ? (
          <EmptyState
            icon={<Handshake className="h-7 w-7 text-cyan-ink" aria-hidden="true" />}
            title={dict.home.partnersEmptyTitle}
            description={dict.home.partnersEmptyBody}
            action={
              <LinkButton href={`${localePath(locale, 'join')}?type=partner`} variant="outline">
                {dict.common.partnerInquiry}
              </LinkButton>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {partners.map((partner, index) => (
              <MotionReveal key={partner.id} delay={Math.min(index * 70, 210)} distance={12} className="h-full">
              <div
                className="h-full rounded-2xl border border-line bg-surface p-6 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-ink">
                      {pickText(partner.name, locale)}
                    </h3>
                    {partner.approvalStatus !== 'approved' && (
                      <StatusBadge variant="warning" icon="clock">
                        {dict.reviewMode.badgeRightsPending}
                      </StatusBadge>
                    )}
                  </div>
                  <p className="text-sm text-ink-secondary leading-relaxed">
                    {pickText(partner.relationshipSummary, locale)}
                  </p>
                </div>
              </div>
              </MotionReveal>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
