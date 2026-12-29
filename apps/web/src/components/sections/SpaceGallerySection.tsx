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

export function SpaceGallerySection({
  locale,
  dict,
  previewUnapproved,
}: {
  locale: Locale;
  dict: UiDictionary;
  previewUnapproved: boolean;
}) {
  const hall = getAssetIfAllowed('hall', previewUnapproved);
  const workshop = getAssetIfAllowed('workshop', previewUnapproved);
  const focus = getAssetIfAllowed('focus', previewUnapproved);
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <Section surface="surface" spacing="default">
      <Container size="wide" className="space-y-10">
        <SectionHeading
          eyebrow={dict.home.spaceEyebrow}
          title={dict.home.spaceHeadline}
          description={dict.home.spaceDescription}
          action={
            <LinkButton href={localePath(locale, 'gallery')} variant="outline" size="sm">
              <span>{dict.home.spaceCta}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
          }
        />

        <MotionReveal className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="contents">
            <MediaFrame
              asset={hall}
              locale={locale}
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 58vw"
              showCaption={Boolean(hall)}
              showPendingBadge={previewUnapproved}
              pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
              placeholderTitle={dict.gallery.catSpace}
              placeholderNote={dict.common.placeholderFrameNote}
            />
            <MediaFrame
              asset={focus}
              locale={locale}
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 768px) 100vw, 58vw"
              showCaption={Boolean(focus)}
              showPendingBadge={previewUnapproved}
              pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
              placeholderTitle={dict.gallery.catStudy}
              placeholderNote={dict.common.placeholderFrameNote}
              objectPosition="center top"
            />
          </div>
          <div className="md:col-span-2">
            <MediaFrame
              asset={workshop}
              locale={locale}
              aspectClassName="aspect-[16/9]"
              sizes="(max-width: 768px) 100vw, 40vw"
              showCaption={Boolean(workshop)}
              showPendingBadge={previewUnapproved}
              pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
              placeholderTitle={dict.gallery.catTraining}
              placeholderNote={dict.common.placeholderFrameNote}
            />
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
