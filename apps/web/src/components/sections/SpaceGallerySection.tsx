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
  const focus = getAssetIfAllowed('focus', previewUnapproved);
  const hall = getAssetIfAllowed('hall', previewUnapproved);
  const workshop = getAssetIfAllowed('workshop', previewUnapproved);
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

        <MotionReveal className="grid grid-cols-1 items-start gap-5 md:grid-cols-12 md:gap-6">
          <div data-photo-story="homepage" className="contents">
            <div className="md:col-span-7">
              <MediaFrame
                asset={focus}
                locale={locale}
                aspectClassName="aspect-[4/3] md:aspect-[1.08/1]"
                sizes="(max-width: 768px) 100vw, 58vw"
                showCaption={Boolean(focus)}
                captionPlacement="overlay"
                categoryLabel={dict.gallery.catStudy}
                showPendingBadge={previewUnapproved}
                pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
                placeholderTitle={dict.gallery.catStudy}
                placeholderNote={dict.common.placeholderFrameNote}
              />
            </div>

            <div className="grid gap-5 md:col-span-5 md:gap-6">
              <MediaFrame
                asset={hall}
                locale={locale}
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 40vw"
                showCaption={Boolean(hall)}
                captionPlacement="overlay"
                categoryLabel={dict.gallery.catSpace}
                showPendingBadge={previewUnapproved}
                pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
                placeholderTitle={dict.gallery.catSpace}
                placeholderNote={dict.common.placeholderFrameNote}
              />
              <MediaFrame
                asset={workshop}
                locale={locale}
                aspectClassName="aspect-[16/10]"
                sizes="(max-width: 768px) 100vw, 40vw"
                showCaption={Boolean(workshop)}
                captionPlacement="overlay"
                categoryLabel={dict.gallery.catTraining}
                showPendingBadge={previewUnapproved}
                pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
                placeholderTitle={dict.gallery.catTraining}
                placeholderNote={dict.common.placeholderFrameNote}
              />
            </div>
          </div>
        </MotionReveal>
      </Container>
    </Section>
  );
}
