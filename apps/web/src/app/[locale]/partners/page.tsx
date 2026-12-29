import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Handshake } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { getAssetIfAllowed, getVisiblePartners } from '@/content/registry';
import { pickText } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { EmptyState } from '@/components/feedback/EmptyState';
import { StatusBadge } from '@/components/brand/StatusBadge';
import { MediaFrame } from '@/components/feedback/MediaFrame';
import { LinkButton } from '@/components/buttons/Button';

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
    path: '/partners',
    title: dict.partners.metaTitle,
    description: dict.partners.metaDescription,
  });
}

export default async function PartnersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();
  const partners = getVisiblePartners(previewUnapproved);
  const pitaAsset = getAssetIfAllowed('pita', previewUnapproved);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.partners, path: localePath(locale, 'partners') },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Section surface="canvas" spacing="compact" className="border-b border-line alq-paper-grid">
        <Container size="wide" className="space-y-6">
          <Breadcrumbs
            locale={locale}
            ariaLabel={dict.common.breadcrumbAria}
            items={[
              { label: dict.nav.home, href: localePath(locale, 'home') },
              { label: dict.nav.partners },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow={dict.partners.eyebrow}
            title={dict.partners.heroHeadline}
            description={dict.partners.heroSubtitle}
          />
        </Container>
      </Section>

      <Section surface="surface" spacing="default">
        <Container size="wide" className="space-y-12">
          {partners.length === 0 ? (
            <EmptyState
              icon={<Handshake className="h-7 w-7 text-cyan-ink" aria-hidden="true" />}
              title={dict.partners.emptyTitle}
              description={dict.partners.emptyBody}
              action={
                <LinkButton href={`${localePath(locale, 'join')}?type=partner`} variant="primary">
                  {dict.partners.ctaButton}
                </LinkButton>
              }
            />
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {partners.map((partner) => (
                  <article
                    key={partner.id}
                    className="rounded-2xl border border-line bg-canvas p-6 sm:p-7 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="font-display text-xl font-bold text-ink">
                        {pickText(partner.name, locale)}
                      </h2>
                      {partner.approvalStatus !== 'approved' && (
                        <StatusBadge variant="warning" icon="clock">
                          {dict.reviewMode.badgeRightsPending}
                        </StatusBadge>
                      )}
                    </div>
                    <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                      {pickText(partner.relationshipSummary, locale)}
                    </p>
                  </article>
                ))}
              </div>

              {pitaAsset && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-line bg-stone-warm p-6 sm:p-8">
                  <div className="lg:col-span-5">
                    <MediaFrame
                      asset={pitaAsset}
                      locale={locale}
                      aspectClassName="aspect-[4/5]"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      showPendingBadge={previewUnapproved}
                      pendingBadgeLabel={dict.reviewMode.badgeRightsPending}
                      placeholderTitle={dict.partners.documentationHeading}
                      placeholderNote={dict.partners.documentationNote}
                    />
                  </div>
                  <div className="lg:col-span-7 space-y-4">
                    <StatusBadge variant="cyan" icon="check">
                      {locale === 'ar' ? 'توثيق منشور' : 'Published documentation'}
                    </StatusBadge>
                    <h2 className="font-display text-2xl font-bold text-ink">
                      {dict.partners.documentationHeading}
                    </h2>
                    <p className="text-base text-ink-secondary leading-relaxed max-w-[54ch]">
                      {dict.partners.documentationNote}
                    </p>

                  </div>
                </div>
              )}
            </>
          )}
        </Container>
      </Section>

      <Section surface="navy" spacing="compact">
        <Container size="default" className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink-inverse">
              {dict.partners.ctaHeadline}
            </h2>
            <p className="text-base text-ink-inverse-muted">{dict.partners.ctaBody}</p>
          </div>
          <LinkButton href={`${localePath(locale, 'join')}?type=partner`} variant="inverse" size="lg">
            {dict.partners.ctaButton}
          </LinkButton>
        </Container>
      </Section>
    </>
  );
}
