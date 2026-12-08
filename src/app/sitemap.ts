import type { MetadataRoute } from 'next';
import { appConfig, routes, siteConfig } from '@/config';

export default function sitemap(): MetadataRoute.Sitemap {
  const publicPaths: string[] = [routes.public.home];
  if (!appConfig.isProduction) {
    publicPaths.push(routes.public.showcase);
  }

  const now = new Date();

  return publicPaths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: now,
    changeFrequency: 'weekly',
    priority: path === '/' ? 1.0 : 0.7,
  }));
}
