import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/config/env';
import { isProductionIndexingEnabled } from '@/lib/seo/indexing';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  if (!isProductionIndexingEnabled()) {
    return {
      rules: { userAgent: '*', disallow: '/' },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Keep draft privacy policy excluded until approved legal text is published.
      disallow: ['/api/', '/*/privacy'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
