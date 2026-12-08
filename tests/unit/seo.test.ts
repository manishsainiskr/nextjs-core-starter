import { describe, expect, it } from 'vitest';
import { buildMetadata } from '@/lib/seo/metadata';
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from '@/lib/seo/json-ld';

describe('SEO Utilities', () => {
  it('builds metadata with canonical URL and noindex option', () => {
    const meta = buildMetadata({
      title: 'Dashboard',
      path: '/dashboard',
      noIndex: true,
    });
    expect(meta.title).toBe('Dashboard');
    expect(meta.alternates?.canonical).toContain('/dashboard');
    expect(meta.robots).toEqual({ index: false, follow: false });
  });

  it('builds valid JSON-LD structures', () => {
    const org = buildOrganizationJsonLd();
    expect(org['@type']).toBe('Organization');

    const breadcrumb = buildBreadcrumbJsonLd([{ label: 'Home', href: '/' }, { label: 'Docs' }]);
    expect(breadcrumb['@type']).toBe('BreadcrumbList');
    expect(breadcrumb.itemListElement).toHaveLength(2);
  });
});
