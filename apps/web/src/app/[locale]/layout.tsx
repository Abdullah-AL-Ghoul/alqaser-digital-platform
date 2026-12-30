import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@fontsource/alexandria/600.css';
import '@fontsource/alexandria/700.css';
import '@fontsource/alexandria/800.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@/app/globals.css';

import { LOCALES, getDirection, isLocale } from '@/lib/localization/locales';
import { getDictionary } from '@/lib/localization/getDictionary';
import { getSiteUrl } from '@/lib/config/env';
import { DirectionShell } from '@/components/layout/DirectionShell';
import { ToastProvider } from '@/components/feedback/Toast';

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
  if (!isLocale(rawLocale)) notFound();

  const locale = rawLocale;
  const dict = getDictionary(locale);
  const dir = getDirection(locale);

  return (
    <html lang={locale} dir={dir} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col bg-canvas text-ink">
        <DirectionShell dir={dir}>
          <ToastProvider dismissLabel={dict.common.close}>{children}</ToastProvider>
        </DirectionShell>
      </body>
    </html>
  );
}
