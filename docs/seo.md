# SEO Infrastructure

- **Metadata Builder**: `buildMetadata()` in `src/lib/seo/metadata.ts` generates canonical URLs, Open Graph tags, Twitter Cards, `hreflang` alternates (when `i18n` is enabled), and `noindex` for protected or staging environments.
- **Structured Data**: `buildOrganizationJsonLd()`, `buildWebSiteJsonLd()`, `buildBreadcrumbJsonLd()`, and `<JsonLd />` in `src/components/seo/JsonLd.tsx`.
- **Sitemap & Robots**: Dynamic `src/app/sitemap.ts` and `src/app/robots.ts`.
