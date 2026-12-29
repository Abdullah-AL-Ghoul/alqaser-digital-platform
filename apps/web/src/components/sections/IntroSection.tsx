import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@alqaser/contracts';
import type { UiDictionary } from '@/content/ar/ui';
import { getAssetIfAllowed } from '@/content/registry';
import { localePath } from '@/lib/localization/routes';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { LinkButton } from '@/components/buttons/Button';
import { MediaFrame } from '@/components/feedback/MediaFrame';
import { MotionReveal } from '@/components/feedback/MotionReveal';

export function IntroSection({
  locale,
  dict,
  previewUnapproved,
}: {
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const teamAsset = getAssetIfAllowed('team', previewUnapproved);
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <Section surface="surface" spacing="default" bordered>
      <Container size="wide">
        <MotionReveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <MediaFrame
              asset={teamAsset}
              locale={locale}
              aspectClassName="aspect-[16/9]"
              sizes="(max-width: 1024px) 100vw, 42vw"
              showPendingBadge={previewUnapproved}
              pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
              placeholderTitle={dict.about.teamEmptyTitle}
              placeholderNote={dict.about.teamEmptyBody}
              objectPosition="center top"
            />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <SectionHeading
              eyebrow={dict.home.introEyebrow}
              title={dict.home.introHeadline}
              description={dict.home.introBody}
            />
            <LinkButton href={localePath(locale, 'about')} variant="outline" size="md">
              <span>{dict.home.introCta}</span>
              <ArrowIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </LinkButton>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
