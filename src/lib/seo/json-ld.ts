import { siteConfig } from '@/config/site';
import { socialConfig } from '@/config/social';
import type { BreadcrumbItem } from '@/components/layout/Breadcrumb';

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: new URL(siteConfig.logo.light, siteConfig.url).toString(),
    sameAs: socialConfig.links.map((link) => link.href),
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
  };
}

export function buildBreadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: item.href ? new URL(item.href, siteConfig.url).toString() : undefined,
    })),
  };
}
