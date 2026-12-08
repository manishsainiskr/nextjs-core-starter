import type { MetadataRoute } from 'next';
import { appConfig, seoConfig, siteConfig } from '@/config';

export default function robots(): MetadataRoute.Robots {
  const isNoIndexEnv = seoConfig.robots.noindexEnvironments.includes(appConfig.environment);

  if (isNoIndexEnv) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [...seoConfig.robots.disallowPaths],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
