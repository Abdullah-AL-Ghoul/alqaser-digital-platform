import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/config/env';
import { STATIC_SITEMAP_ROUTES, localePath } from '@/lib/localization/routes';
import { getVisibleNews, getVisiblePrograms } from '@/content/registry';

/**
 * Emit lastModified only when the content source exposes an actual modification
 * timestamp. Publication dates and a repository-wide constant are not reliable
 * substitutes for the last content update.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const key of STATIC_SITEMAP_ROUTES) {
    const arPath = localePath('ar', key);
    const enPath = localePath('en', key);
    entries.push({
      url: `${siteUrl}${arPath}`,
      changeFrequency: key === 'home' ? 'weekly' : 'monthly',
      priority: key === 'home' ? 1.0 : key === 'programs' || key === 'join' ? 0.9 : 0.7,
      alternates: {
        languages: {
          ar: `${siteUrl}${arPath}`,
          en: `${siteUrl}${enPath}`,
          'x-default': `${siteUrl}${arPath}`,
        },
      },
    });
  }

  for (const program of getVisiblePrograms()) {
    const arPath = localePath('ar', 'programs', program.slug);
    const enPath = localePath('en', 'programs', program.slug);
    entries.push({
      url: `${siteUrl}${arPath}`,
      changeFrequency: 'weekly',
      priority: 0.8,
      alternates: {
        languages: {
          ar: `${siteUrl}${arPath}`,
          en: `${siteUrl}${enPath}`,
          'x-default': `${siteUrl}${arPath}`,
        },
      },
    });
  }

  for (const post of getVisibleNews()) {
    const arPath = localePath('ar', 'news', post.slug);
    const enPath = localePath('en', 'news', post.slug);
    entries.push({
      url: `${siteUrl}${arPath}`,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: {
        languages: {
          ar: `${siteUrl}${arPath}`,
          en: `${siteUrl}${enPath}`,
          'x-default': `${siteUrl}${arPath}`,
        },
      },
    });
  }

  return entries;
}
