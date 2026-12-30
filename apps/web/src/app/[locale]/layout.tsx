import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@fontsource/alexandria/arabic-600.css';
import '@fontsource/alexandria/arabic-700.css';
import '@fontsource/alexandria/arabic-800.css';
import '@fontsource/alexandria/latin-600.css';
import '@fontsource/alexandria/latin-700.css';
import '@fontsource/alexandria/latin-800.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-700.css';
import '@fontsource/ibm-plex-sans-arabic/latin-400.css';
import '@fontsource/ibm-plex-sans-arabic/latin-500.css';
import '@fontsource/ibm-plex-sans-arabic/latin-600.css';
import '@fontsource/ibm-plex-sans-arabic/latin-700.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import '@/app/globals.css';

import { LOCALES, getDirection, isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { isPreviewUnapprovedEnabled, getSiteUrl } from '@/lib/config/env';
import { getVisibleContacts } from '@/content/registry';
import { isProductionIndexingEnabled } from '@/lib/seo/indexing';
import {
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from '@/lib/seo/jsonLd';
import { DirectionShell } from '@/components/layout/DirectionShell';
import { SkipLink } from '@/components/layout/SkipLink';
import { ReviewModeBanner } from '@/components/layout/ReviewModeBanner';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ToastProvider } from '@/components/feedback/Toast';
import { MobileActionBar } from '@/components/navigation/MobileActionBar';

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : 'ar';
  const siteUrl = getSiteUrl();
  const title =
    locale === 'ar'
      ? 'مساحة القصر التعليمية | أنت لستَ وحدك'
      : 'Alqaser Educational Space | You Are Not Alone';

  return {
    metadataBase: new URL(siteUrl),
    title,
    icons: {
      icon: [{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    robots: isProductionIndexingEnabled()
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }

  const locale = rawLocale;
  const dir = getDirection(locale);
  const dict = getDictionary(locale);
  const previewUnapproved = isPreviewUnapprovedEnabled();
  const whatsappChannel = getVisibleContacts(previewUnapproved).find((c) => c.id === 'whatsapp');

  const orgSchema = buildOrganizationJsonLd(locale);
  const siteSchema = buildWebSiteJsonLd(locale);

  return (
    <html lang={locale} dir={dir} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col bg-canvas text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteSchema) }}
        />
        <DirectionShell dir={dir}>
          <ToastProvider dismissLabel={dict.common.close}>
            <SkipLink label={dict.skipToContent} />
            {previewUnapproved && <ReviewModeBanner dict={dict} />}
            {locale === 'en' && (
              <div
                role="note"
                data-testid="draft-translation-notice"
                className="border-b border-warning-border bg-warning-bg/85 px-4 py-2 text-center text-xs font-medium text-warning-fg"
              >
                <span className="inline-flex flex-wrap items-center justify-center gap-2">
                  <span className="rounded-full border border-warning-border bg-surface px-2 py-0.5 text-[11px] font-bold">
                    {dict.reviewMode.badgeDraftTranslation}
                  </span>
                  <span>
                    Some English content is an editorial translation pending institutional review.
                  </span>
                </span>
              </div>
            )}
            <SiteHeader locale={locale} dict={dict} />
            <main id="main-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <SiteFooter locale={locale} dict={dict} previewUnapproved={previewUnapproved} />
            <MobileActionBar locale={locale} whatsappHref={whatsappChannel?.href} />
          </ToastProvider>
        </DirectionShell>
      </body>
    </html>
  );
}
