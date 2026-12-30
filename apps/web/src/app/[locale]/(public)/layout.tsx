import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled } from '@/lib/config/env';
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from '@/lib/seo/jsonLd';
import { SkipLink } from '@/components/layout/SkipLink';
import { ReviewModeBanner } from '@/components/layout/ReviewModeBanner';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';

export default async function PublicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();

  const locale = rawLocale;
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();
  const orgSchema = buildOrganizationJsonLd(locale);
  const siteSchema = buildWebSiteJsonLd(locale);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      <SkipLink label={dict.skipToContent} />
      {previewUnapproved && <ReviewModeBanner dict={dict} />}
      <SiteHeader locale={locale} dict={dict} />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <SiteFooter locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
    </>
  );
}
