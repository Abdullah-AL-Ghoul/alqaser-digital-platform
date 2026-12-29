import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { getAssetIfAllowed, getVisiblePrograms } from '@/content/registry';
import type { AssetId } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { ProgramCatalogClient } from '@/features/programs/ProgramCatalogClient';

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
    path: '/programs',
    title: dict.programs.metaTitle,
    description: dict.programs.metaDescription,
  });
}

export default async function ProgramsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();

  const resolvedPrograms = getVisiblePrograms(previewUnapproved).map((program) => ({
    program,
    asset: program.imageId ? getAssetIfAllowed(program.imageId as AssetId, previewUnapproved) : null,
  }));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.programs, path: localePath(locale, 'programs') },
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
              { label: dict.nav.programs },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow={dict.programs.eyebrow}
            title={dict.programs.heroHeadline}
            description={dict.programs.heroSubtitle}
          />
          <div className="inline-flex items-start gap-2.5 rounded-xl border border-info-border bg-info-bg px-4 py-3 text-sm text-info-fg max-w-3xl">
            <ShieldCheck className="h-4 w-4 shrink-0 mt-1" aria-hidden="true" />
            <p className="leading-relaxed">{dict.programs.enrollmentRule}</p>
          </div>
        </Container>
      </Section>

      <Section surface="stone" spacing="default">
        <Container size="wide">
          <ProgramCatalogClient
            programs={resolvedPrograms}
            locale={locale}
            dict={dict}
            previewUnapproved={previewUnapproved}
          />
        </Container>
      </Section>
    </>
  );
}
