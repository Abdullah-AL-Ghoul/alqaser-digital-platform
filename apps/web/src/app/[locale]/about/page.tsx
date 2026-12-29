import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpLeft, ArrowUpRight, Compass, GraduationCap } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { CORE_SERVICES, INSTITUTION_IDENTITY, getAssetIfAllowed } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { MediaFrame } from '@/components/feedback/MediaFrame';
import { ServiceRowsList } from '@/components/cards/ServiceRow';
import { LinkButton } from '@/components/buttons/Button';
import { FortressDivider } from '@/components/brand/FortressMotif';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : 'ar';
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: '/about',
    title: dict.about.metaTitle,
    description: dict.about.metaDescription,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();
  const hallAsset = getAssetIfAllowed('hall', previewUnapproved);
  const teamAsset = getAssetIfAllowed('team', previewUnapproved);
  const ArrowIcon = locale === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.about, path: localePath(locale, 'about') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial About Hero */}
      <Section surface="canvas" spacing="compact" className="border-b border-line alq-paper-grid">
        <Container size="wide" className="space-y-8">
          <Breadcrumbs
            locale={locale}
            ariaLabel={dict.common.breadcrumbAria}
            items={[
              { label: dict.nav.home, href: localePath(locale, 'home') },
              { label: dict.nav.about },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                as="h1"
                eyebrow={dict.about.eyebrow}
                title={dict.about.heroHeadline}
                description={dict.about.heroSubtitle}
              />
              <FortressDivider />
            </div>
            <div className="lg:col-span-6">
              <MediaFrame
                asset={hallAsset}
                locale={locale}
                aspectClassName="aspect-[16/11]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                showPendingBadge={previewUnapproved}
                pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
                placeholderTitle={dict.common.placeholderFrameEyebrow}
                placeholderNote={dict.common.placeholderFrameNote}
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* Our Story */}
      <Section surface="surface" spacing="default" bordered>
        <Container size="wide" className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {dict.about.storyHeading}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="font-display text-xl sm:text-2xl text-ink leading-[1.65] max-w-[44ch]">
              {pickText(INSTITUTION_IDENTITY.storyBody, locale)}
            </p>
          </div>
        </Container>
      </Section>

      {/* Published vision and the student-first principle */}
      <Section surface="navy" spacing="default" bordered>
        <Container size="wide" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <article className="lg:col-span-7 rounded-[1.75rem] border border-navy-border bg-navy-elevated p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-9">
            <div className="flex items-center gap-3 text-cyan-luminous">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-luminous/25 bg-cyan-luminous/10">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold tracking-[0.16em] uppercase">{dict.about.visionHeading}</span>
            </div>
            <p className="font-display text-2xl sm:text-3xl lg:text-[2.65rem] font-bold leading-[1.55] text-ink-inverse max-w-[24ch]">
              {pickText(INSTITUTION_IDENTITY.visionBody, locale)}
            </p>
            <span className="h-1 w-20 rounded-full bg-cyan-luminous" aria-hidden="true" />
          </article>

          <article className="lg:col-span-5 rounded-[1.75rem] border border-line bg-canvas p-8 sm:p-10 flex flex-col justify-between gap-8">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-info-border bg-brand-soft text-brand">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="space-y-3">
              <p className="text-xs font-bold tracking-[0.16em] text-cyan-ink">{locale === 'ar' ? 'جوهر الحكاية' : 'THE HEART OF THE STORY'}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
                {locale === 'ar' ? 'الطالب هو حجر الأساس' : 'The student is the cornerstone'}
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                {pickText(INSTITUTION_IDENTITY.storyBody, locale)}
              </p>
            </div>
          </article>
        </Container>
      </Section>

      {/* What We Do */}
      <Section surface="surface" spacing="default">
        <Container size="wide" className="space-y-10">
          <SectionHeading
            eyebrow={dict.home.servicesEyebrow}
            title={dict.about.servicesHeading}
            description={dict.about.servicesSubtitle}
          />
          <ServiceRowsList services={CORE_SERVICES} locale={locale} />
        </Container>
      </Section>

      {/* Collective Team Photograph */}
      <Section surface="canvas" spacing="default" bordered>
        <Container size="wide" className="space-y-8">
          <SectionHeading
            title={dict.about.teamHeading}
            description={dict.about.teamSubtitle}
          />
          <MediaFrame
            asset={teamAsset}
            locale={locale}
            aspectClassName="aspect-[1600/826]"
            sizes="(max-width: 1200px) 100vw, 1140px"
            showCaption={Boolean(teamAsset)}
            showPendingBadge={previewUnapproved}
            pendingBadgeLabel={dict.reviewMode.badgeConsentPending}
            placeholderTitle={dict.about.teamEmptyTitle}
            placeholderNote={dict.about.teamEmptyBody}
            objectPosition="center top"
          />
        </Container>
      </Section>

      {/* CTA */}
      <Section surface="navy" spacing="compact">
        <Container size="default" className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink-inverse">
              {dict.about.ctaHeadline}
            </h2>
            <p className="text-base text-ink-inverse-muted">{dict.about.ctaBody}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LinkButton href={localePath(locale, 'programs')} variant="inverse">
              <span>{dict.common.explorePrograms}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton
              href={localePath(locale, 'join')}
              variant="outline"
              className="border-navy-border text-ink-inverse hover:bg-navy-elevated"
            >
              {dict.common.applyNow}
            </LinkButton>
          </div>
        </Container>
      </Section>
    </>
  );
}
