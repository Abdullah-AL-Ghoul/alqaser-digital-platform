import Link from 'next/link';
import { ArrowUpLeft, ArrowUpRight, Clock } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getAssetIfAllowed, getVisiblePrograms } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { EmptyState } from '@/components/feedback/EmptyState';
import { LinkButton } from '@/components/buttons/Button';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { MediaFrame } from '@/components/feedback/MediaFrame';
import { MotionReveal } from '@/components/feedback/MotionReveal';

export function ProgramsPreviewSection({
  locale,
  dict,
  previewUnapproved,
}: {
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const programs = getVisiblePrograms(previewUnapproved);
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <Section surface="stone" spacing="default" bordered>
      <Container size="wide" className="space-y-10">
        <SectionHeading
          eyebrow={dict.home.programsEyebrow}
          title={dict.home.programsHeadline}
          action={
            <LinkButton href={localePath(locale, 'programs')} variant="outline" size="sm">
              <span>{dict.common.explorePrograms}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          }
        />

        {programs.length === 0 ? (
          <EmptyState
            title={dict.home.programsEmptyTitle}
            description={dict.home.programsEmptyBody}
            action={
              <LinkButton href={localePath(locale, 'join')} variant="primary">
                {dict.common.applyNow}
              </LinkButton>
            }
          />
        ) : (
          <div className="space-y-6">
            {programs.map((program, index) => {
              const asset = program.imageId
                ? getAssetIfAllowed(program.imageId as 'workshop', previewUnapproved)
                : null;
              return (
                <MotionReveal key={program.id} delay={Math.min(index * 75, 225)} distance={14}>
                <article
                  className="rounded-2xl border border-line bg-surface p-5 sm:p-7 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  <div className="md:col-span-4">
                    <MediaFrame
                      asset={asset}
                      locale={locale}
                      aspectClassName="aspect-[4/3]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      showPendingBadge={previewUnapproved}
                      pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
                      placeholderTitle={dict.common.placeholderFrameEyebrow}
                      placeholderNote={dict.common.placeholderFrameNote}
                    />
                  </div>
                  <div className="md:col-span-8 space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge variant="cyan">
                        {dict.programs.categoryDigitalEconomy}
                      </StatusBadge>
                      {program.approvalStatus !== 'approved' && (
                        <StatusBadge variant="warning" icon="clock">
                          {dict.reviewMode.badgePending}
                        </StatusBadge>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-ink">
                      <Link
                        href={localePath(locale, 'programs', program.slug)}
                        className="hover:text-brand"
                      >
                        {pickText(program.title, locale)}
                      </Link>
                    </h3>
                    <p className="text-base text-ink-secondary leading-relaxed max-w-[58ch]">
                      {pickText(program.summary, locale)}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                        <Clock className="h-4 w-4 text-cyan-ink" aria-hidden="true" />
                        <span>
                          {program.hoursVerified && program.trainingHours
                            ? dict.programs.hoursLabel.replace('{hours}', String(program.trainingHours))
                            : dict.programs.hoursUnverified}
                        </span>
                      </span>
                      <LinkButton
                        href={localePath(locale, 'programs', program.slug)}
                        variant="primary"
                        size="sm"
                      >
                        <span>{dict.common.viewDetails}</span>
                        <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                      </LinkButton>
                    </div>
                  </div>
                </article>
                </MotionReveal>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}
