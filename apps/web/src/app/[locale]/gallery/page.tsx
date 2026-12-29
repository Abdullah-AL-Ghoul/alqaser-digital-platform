import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { MEDIA_ASSETS, getVisibleGalleryItems } from '@/content/registry';
import type { AssetId } from '@/content/types';
import { localePath } from '@/lib/localization/routes';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd } from '@/lib/seo/jsonLd';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/typography/SectionHeading';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs';
import { GalleryClient, type ResolvedGalleryEntry } from '@/components/gallery/GalleryClient';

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
    path: '/gallery',
    title: dict.gallery.metaTitle,
    description: dict.gallery.metaDescription,
  });
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();

  const entries: ResolvedGalleryEntry[] = getVisibleGalleryItems(previewUnapproved).map((item) => ({
    item,
    asset: MEDIA_ASSETS[item.imageId as AssetId],
  }));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: dict.nav.home, path: localePath(locale, 'home') },
    { name: dict.nav.gallery, path: localePath(locale, 'gallery') },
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
              { label: dict.nav.gallery },
            ]}
          />
          <SectionHeading
            as="h1"
            eyebrow={dict.gallery.eyebrow}
            title={dict.gallery.heroHeadline}
            description={dict.gallery.heroSubtitle}
          />
        </Container>
      </Section>

      <Section surface="stone" spacing="default">
        <Container size="wide">
          <GalleryClient
            entries={entries}
            locale={locale}
            dict={dict}
            previewUnapproved={previewUnapproved}
          />
        </Container>
      </Section>
    </>
  );
}
