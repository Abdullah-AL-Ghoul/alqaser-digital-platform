import type { Metadata } from 'next';
import type { Locale } from '@alqaser/contracts';
import { getSiteUrl } from '@/lib/config/env';

interface BuildPageMetadataInput {
  locale: Locale;
  path: string; // e.g., '' for home, '/about', '/programs/digital-presence'
  title: string;
  description: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
}

const OG_IMAGE = '/images/alqaser/og-alqaser.jpg';

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  noIndex = false,
  type = 'website',
  publishedTime,
}: BuildPageMetadataInput): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${siteUrl}/${locale}${normalizedPath}`;
  const arUrl = `${siteUrl}/ar${normalizedPath}`;
  const enUrl = `${siteUrl}/en${normalizedPath}`;
  const siteName =
    locale === 'ar' ? 'مساحة القصر التعليمية' : 'Alqaser Educational Space';
  const isPreviewDeployment = process.env.VERCEL_ENV === 'preview';
  const isNonProductionDeployment = Boolean(
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production',
  );
  const shouldNoIndex = noIndex || isPreviewDeployment || isNonProductionDeployment;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      absolute: `${title} | ${siteName}`,
    },
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ar: arUrl,
        en: enUrl,
        'x-default': arUrl,
      },
    },
    openGraph: {
      type,
      locale: locale === 'ar' ? 'ar_PS' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_PS'],
      url: canonicalUrl,
      siteName,
      title: `${title} | ${siteName}`,
      description,
      ...(publishedTime ? { publishedTime } : {}),
      images: [
        {
          url: `${siteUrl}${OG_IMAGE}`,
          width: 1200,
          height: 630,
          alt: siteName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${siteName}`,
      description,
      images: [`${siteUrl}${OG_IMAGE}`],
    },
    robots: shouldNoIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}
