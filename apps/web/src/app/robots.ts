import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/config/env';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const isProductionDeployment = process.env.VERCEL_ENV === 'production';

  if (!isProductionDeployment) {
    return {
      rules: { userAgent: '*', disallow: '/' },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
