import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/config/env';
import { STATIC_SITEMAP_ROUTES, localePath } from '@/lib/localization/routes';
import { getVisibleNews, getVisiblePrograms } from '@/content/registry';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date('2026-12-28T00:00:00Z');
  const entries: MetadataRoute.Sitemap = [];

  for (const key of STATIC_SITEMAP_ROUTES) {
    const arPath = localePath('ar', key);
    const enPath = localePath('en', key);
    entries.push({
      url: `${siteUrl}${arPath}`,
      lastModified,
      changeFrequency: key === 'home' ? 'weekly' : 'monthly',
      priority: key === 'home' ? 1.0 : key === 'programs' || key === 'join' ? 0.9 : 0.7,
      alternates: {
        languages: {
          ar: `${siteUrl}${arPath}`,
          en: `${siteUrl}${enPath}`,
        },
      },
    });
  }

  for (const program of getVisiblePrograms()) {
    const arPath = localePath('ar', 'programs', program.slug);
    const enPath = localePath('en', 'programs', program.slug);
    entries.push({
      url: `${siteUrl}${arPath}`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          ar: `${siteUrl}${arPath}`,
          en: `${siteUrl}${enPath}`,
        },
      },
    });
  }

  for (const post of getVisibleNews()) {
    const arPath = localePath('ar', 'news', post.slug);
    const enPath = localePath('en', 'news', post.slug);
    entries.push({
      url: `${siteUrl}${arPath}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          ar: `${siteUrl}${arPath}`,
          en: `${siteUrl}${enPath}`,
        },
      },
    });
  }

  return entries;
}
