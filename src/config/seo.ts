import { siteConfig } from './site';
import { appConfig } from './app';

export const seoConfig = {
  titleTemplate: `%s | ${siteConfig.name}`,
  defaultTitle: siteConfig.name,
  defaultDescription: siteConfig.description,
  siteUrl: siteConfig.url,
  openGraph: {
    type: 'website' as const,
    locale: appConfig.locale,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image' as const,
    creator: '',
  },
  robots: {
    disallowPaths: [
      '/dashboard',
      '/api',
      '/login',
      '/register',
      '/forgot-password',
      '/reset-password',
    ],
    noindexEnvironments: ['staging', 'test'] as readonly string[],
  },
} as const;
