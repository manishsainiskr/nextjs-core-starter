# Changelog

All notable changes to `nextjs-core-starter` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-07

### Added

- Core Next.js App Router foundation with TypeScript strict mode, Tailwind CSS v4, and Shadcn/UI primitives
- Zod-validated environment configuration (`env.ts` / `env.server.ts`) and centralized config modules
- Feature flag system controlling auth, registration, dark mode, i18n, analytics, cookie consent, maintenance mode, and PWA
- Dual API layer: server-only Fetch client + client-side Axios with correlation IDs, normalized errors, idempotent retries, and TanStack Query integration
- Pluggable authentication (Mock + Spring Boot JWT adapters), HttpOnly cookie BFF routes, single-flight concurrent token refresh, RBAC/permission helpers, and `src/proxy.ts`
- Accessible Layout, Form, Data Display, Feedback, Guard, and Utility components + `/showcase` page
- 14 SSR-safe custom hooks
- SEO infrastructure (metadata builder, JSON-LD, dynamic `sitemap.ts` and `robots.ts`)
- Provider-independent Analytics gated by Cookie Consent, plus `next-intl` translations (`en`, `hi`) and formatting utilities
- Structured logger, `/api/health`, Vitest + RTL + MSW, Playwright E2E, multi-stage non-root `Dockerfile`, `docker-compose.yml`, and GitHub Actions CI
- Interactive `npm run setup`, `npm run generate:feature`, `npm run validate`, and full `docs/` suite
