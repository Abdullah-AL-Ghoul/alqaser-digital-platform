import type { Locale } from '@alqaser/contracts';
import { getSiteUrl } from '@/lib/config/env';

/**
 * Safely serialize JSON-LD for embedding inside a `<script type="application/ld+json">`
 * element. Escapes `<` to neutralize `</script>` and HTML comments, and escapes
 * U+2028/U+2029 line/paragraph separators while remaining valid JSON.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

/**
 * Structured data limited strictly to verified institutional facts.
 * No fabricated founding dates, ratings, reviews, awards, staff counts,
 * or unconfirmed street addresses / phone numbers.
 */

export function buildOrganizationJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: locale === 'ar' ? 'مساحة القصر التعليمية' : 'Alqaser Educational Space',
    alternateName: locale === 'ar' ? 'Alqaser Educational Space' : 'مساحة القصر التعليمية',
    url: `${siteUrl}/${locale}`,
    logo: `${siteUrl}/images/alqaser/logo-512.webp`,
    areaServed: {
      '@type': 'Place',
      name: locale === 'ar' ? 'غزة، فلسطين' : 'Gaza, Palestine',
    },
  };
}

export function buildWebSiteJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: locale === 'ar' ? 'مساحة القصر التعليمية' : 'Alqaser Educational Space',
    url: `${siteUrl}/${locale}`,
    inLanguage: locale === 'ar' ? 'ar' : 'en',
  };
}

export interface BreadcrumbJsonLdItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbJsonLdItem[]) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

export function buildArticleJsonLd(input: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  publishedAt: string;
}) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    inLanguage: input.locale,
    datePublished: input.publishedAt,
    mainEntityOfPage: `${siteUrl}${input.path}`,
    publisher: {
      '@type': 'EducationalOrganization',
      name: input.locale === 'ar' ? 'مساحة القصر التعليمية' : 'Alqaser Educational Space',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/alqaser/logo-512.webp`,
      },
    },
  };
}
