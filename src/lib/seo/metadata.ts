import type { Metadata } from 'next';
import { appConfig, featureFlags, seoConfig, siteConfig } from '@/config';

export interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata(options: BuildMetadataOptions = {}): Metadata {
  const title = options.title ?? seoConfig.defaultTitle;
  const description = options.description ?? seoConfig.defaultDescription;
  const canonicalPath = options.path ?? '/';
  const canonicalUrl = new URL(canonicalPath, siteConfig.url).toString();
  const imageUrl = options.image
    ? new URL(options.image, siteConfig.url).toString()
    : `${siteConfig.url}${siteConfig.ogImage}`;

  const isStagingOrNoIndex =
    options.noIndex || seoConfig.robots.noindexEnvironments.includes(appConfig.environment);

  const languages = featureFlags.i18n
    ? Object.fromEntries(
        appConfig.supportedLocales.map((locale) => [
          locale,
          new URL(
            `/${locale}${canonicalPath === '/' ? '' : canonicalPath}`,
            siteConfig.url,
          ).toString(),
        ]),
      )
    : undefined;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    robots: isStagingOrNoIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      type: seoConfig.openGraph.type,
      locale: appConfig.locale,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: seoConfig.twitter.card,
      title,
      description,
      images: [imageUrl],
    },
  };
}
