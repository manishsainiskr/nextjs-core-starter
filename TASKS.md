# `nextjs-core-starter` — Implementation Tasks & Checklist

This document tracks the phase-wise implementation of the enterprise-grade, reusable Next.js starter kit (`nextjs-core-starter`).

---

## Phase 1 — Core Foundation

- [x] Initialize Git repository (`git init`) and `.nvmrc` (Node 24 / LTS compatibility)
- [x] Initialize `package.json` with `npm` and commit `package-lock.json`
- [x] Install core dependencies (latest stable, mutually compatible):
  - [x] `next`, `react`, `react-dom`, `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
  - [x] `tailwindcss`, `@tailwindcss/postcss`, `postcss`
  - [x] `lucide-react`, `sonner`, `next-themes`, `clsx`, `tailwind-merge`, `class-variance-authority`
  - [x] `zod`, `react-hook-form`, `@hookform/resolvers`
  - [x] `@tanstack/react-query`, `axios`
- [x] Install dev & quality dependencies:
  - [x] `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`
  - [x] `husky`, `lint-staged`, `@commitlint/cli`, `@commitlint/config-conventional`
  - [x] `vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `msw`
  - [x] `@playwright/test`, `@next/bundle-analyzer`
- [x] Configure `tsconfig.json` (`strict: true`, `noUncheckedIndexedAccess`, path aliases `@/*`)
- [x] Configure `next.config.ts` (security headers, image optimization, bundle analyzer toggle, typed routes)
- [x] Configure `eslint.config.mjs`, `.prettierrc`, `.editorconfig`, `.gitignore`, `.dockerignore`
- [x] Configure Husky hooks (`.husky/pre-commit`, `.husky/commit-msg`), `lint-staged`, and `commitlint.config.mjs`
- [x] Create `.vscode/settings.json` and `.vscode/extensions.json`
- [x] Create modular folder architecture (`src/app`, `src/components`, `src/config`, `src/constants`, `src/features`, `src/hooks`, `src/i18n`, `src/lib`, `src/providers`, `src/services`, `src/stores`, `src/styles`, `src/types`, `src/utils`, `tests`, `scripts`, `docs`, `messages`, `public`)
- [x] Implement Zod-validated environment configuration (`src/config/env.ts`, server-only vs public `NEXT_PUBLIC_*` split) and `.env.example`
- [x] Implement centralized configuration modules (`app.ts`, `site.ts`, `auth.ts`, `routes.ts`, `seo.ts`, `theme.ts`, `features.ts`, `navigation.ts`, `social.ts`, `api.ts`)
- [x] Configure Shadcn/UI (`components.json`) and foundational `src/app/globals.css` design tokens
- [x] Implement base `src/app/layout.tsx`, `loading.tsx`, `error.tsx`, `global-error.tsx`, `not-found.tsx`
- [x] Verify Phase 1: `typecheck`, `lint`, `format:check`, `build`

---

## Phase 2 — API and Authentication

- [x] Define standard API & pagination types (`src/types/api.ts`, `src/types/pagination.ts`)
- [x] Implement centralized error normalization (`src/lib/api/errors.ts`) covering 400, 401, 403, 404, 409, 422, 429, 500, network & timeout errors
- [x] Implement configurable API response adapter (`src/lib/api/adapter.ts`) supporting Spring Boot REST & custom REST backends
- [x] Implement server-side Fetch API client (`src/lib/api/server-client.ts`) with timeout, correlation IDs, `server-only` guard, and safe retry policy (idempotent only)
- [x] Implement client-side Axios API client (`src/lib/api/client.ts`) with request/response interceptors, correlation IDs, cancellation, upload progress, and multipart support
- [x] Implement file upload/download utilities (`src/lib/api/files.ts`) with validation
- [x] Configure TanStack Query (`src/lib/query/client.ts`, `src/lib/query/keys.ts`, `src/providers/query-provider.tsx`) with mutation helpers & cache invalidation
- [x] Implement authentication types & contracts (`src/lib/auth/types.ts`) without hardcoded business roles
- [x] Implement pluggable Auth Adapter interface (`src/lib/auth/adapter.ts`), Spring Boot JWT adapter (`src/lib/auth/spring-boot-adapter.ts`), and Mock Auth adapter (`src/lib/auth/mock-adapter.ts`)
- [x] Implement concurrent token refresh queue & refresh-loop prevention (`src/lib/auth/refresh.ts`)
- [x] Implement secure HttpOnly cookie session helpers (`src/lib/auth/session.ts`) & BFF auth route handlers (`src/app/api/auth/*`)
- [x] Implement RBAC & permission evaluation utilities (`src/lib/auth/permissions.ts`)
- [x] Implement security utilities: CSRF token helper, open-redirect validator (`src/lib/security/redirect.ts`), rate limiter (`src/lib/security/rate-limit.ts`), sensitive data masking (`src/lib/security/mask.ts`)
- [x] Implement Next.js request proxy/middleware (`src/proxy.ts`) for protected/guest routes, maintenance mode, and correlation IDs
- [x] Implement auth pages in `src/app/(auth)/` (login, register, forgot-password, reset-password) and protected example route in `src/app/(protected)/`
- [x] Verify Phase 2: unit tests for env, API errors, concurrent token refresh, permissions, redirects; `typecheck`, `lint`, `build`

---

## Phase 3 — UI and Design System

- [x] Finalize design system CSS variables (`src/styles/tokens.css`, `src/app/globals.css`) for primary, secondary, semantic colors, typography, spacing, radii, shadows, light/dark/system themes, and reduced-motion support
- [x] Implement `ThemeProvider` (`src/providers/theme-provider.tsx`) and `Sonner` toaster provider
- [x] Install/build Shadcn/UI base primitives in `src/components/ui/`
- [x] Implement Layout components (`src/components/layout/`): `Header`, `Footer`, `Navbar`, `Sidebar`, `Container`, `PageHeader`, `Section`, `Breadcrumb`, `MobileNav`
- [x] Implement Form components (`src/components/forms/`): `TextInput`, `PasswordInput`, `TextArea`, `Select`, `MultiSelect`, `SearchInput`, `Checkbox`, `RadioGroup`, `DatePicker`, `FileUpload`, `ImageUpload`, `FormError`, `SubmitButton`
- [x] Implement Data Display components (`src/components/data-display/`): `DataTable`, `Pagination`, `FilterPanel`, `SortControl`, `StatusBadge`, `EmptyState`, `ResponsiveTable`
- [x] Implement Feedback components (`src/components/feedback/`): `Loader`, `PageLoader`, `Skeleton`, `ErrorState`, `ConfirmDialog`, `DeleteDialog`, `OfflineBanner`, `RetryButton`
- [x] Implement Common/Utility components (`src/components/common/`): `CopyButton`, `ShareButton`, `ScrollToTop`, `OptimizedImage`, `ImagePreview`, `ThemeSwitcher`, `LanguageSwitcher`
- [x] Implement Guard components (`src/components/guards/`): `AuthGuard`, `GuestGuard`, `PermissionGuard`
- [x] Implement and test reusable custom hooks (`src/hooks/`): `useAuth`, `usePermission`, `useDebounce`, `useThrottle`, `useMediaQuery`, `useLocalStorage`, `useSessionStorage`, `useClickOutside`, `usePagination`, `useQueryParams`, `useFileUpload`, `useCopyToClipboard`, `useNetworkStatus`, `useDisclosure`
- [x] Build development Component Showcase page (`src/app/(public)/showcase/page.tsx`)
- [x] Verify Phase 3: component & hook unit tests, accessibility checks, `typecheck`, `lint`, `build`

---

## Phase 4 — SEO and Optional Modules

- [x] Implement SEO metadata & structured-data utilities (`src/lib/seo/metadata.ts`, `src/lib/seo/json-ld.ts`, `src/components/seo/JsonLd.tsx`)
- [x] Implement dynamic `src/app/sitemap.ts` and `src/app/robots.ts` with noindex support for protected/staging routes
- [x] Implement feature flag evaluation system (`src/config/features.ts`, `src/lib/features/`) ensuring disabled modules avoid network/bundle overhead and expose no secrets
- [x] Implement provider-independent Analytics interface (`src/lib/analytics/`) with optional GA4, GTM, Google Ads, Meta Pixel, and Core Web Vitals (`src/instrumentation.ts` / `WebVitals`)
- [x] Implement Cookie Consent manager & banner (`src/components/common/CookieConsent.tsx`, `src/lib/analytics/consent.ts`) gating non-essential tracking scripts
- [x] Implement optional Internationalization (`next-intl`) with `messages/en.json`, `messages/hi.json`, `src/i18n/`, locale-aware formatting (date, number, currency, timezone), and RTL foundation
- [x] Implement optional Zustand store foundation (`src/stores/ui-store.ts`) and optional PWA manifest/configuration
- [x] Verify Phase 4: feature flag tests, `typecheck`, `lint`, `build`

---

## Phase 5 — Production Infrastructure

- [x] Implement structured logger (`src/lib/logger/index.ts`) with sensitive data masking and correlation IDs
- [x] Implement optional Sentry integration (`src/instrumentation.ts`, `global-error.tsx`) gated by feature flag & env
- [x] Implement health check endpoint (`src/app/api/health/route.ts`)
- [x] Configure Vitest (`vitest.config.ts`), MSW handlers (`tests/mocks/`), and test fixtures (`tests/fixtures/`)
- [x] Configure Playwright (`playwright.config.ts`) and E2E tests (`tests/e2e/`) covering critical flows (home, auth mock flow, theme switch, showcase, protected route redirect)
- [x] Create multi-stage `Dockerfile` (non-root production user) and `docker-compose.yml`
- [x] Create GitHub Actions CI workflow (`.github/workflows/ci.yml`) and issue templates (`.github/ISSUE_TEMPLATE/`)
- [x] Verify Phase 5: `npm run test`, `npm run test:coverage`, `npm run test:e2e`, `npm run lint`, `npm run typecheck`, `npm run format:check`, `npm run build`

---

## Phase 6 — Reusability & Documentation

- [x] Implement cross-platform interactive setup script (`scripts/setup.mjs`) for `npm run setup`
- [x] Implement feature generator script (`scripts/generate-feature.mjs`) for `npm run generate:feature -- <name>` with path-traversal & overwrite protection
- [x] Implement environment validation script (`scripts/validate-env.mjs`) and `npm run validate`
- [x] Create complete documentation suite in `docs/`:
  - [x] `architecture.md`, `getting-started.md`, `configuration.md`, `authentication.md`, `api-integration.md`
  - [x] `components.md`, `feature-development.md`, `security.md`, `seo.md`, `analytics.md`
  - [x] `testing.md`, `coding-standards.md`, `deployment.md`, `troubleshooting.md`, `upgrade-guide.md`
- [x] Write `README.md` (with GitHub template usage & Spring Boot integration examples) and `CHANGELOG.md` (SemVer `1.0.0`)
- [x] Run final full verification across all npm scripts and update `TASKS.md`

---

## Final Production Readiness Audit (`v1.0.0`)

- [x] Complete codebase, security, auth, feature-flag, UI/accessibility, SEO, and performance audit
- [x] Harden production auth guard (block `AUTH_ADAPTER=mock` in production) and server-side `/dashboard` session check
- [x] Fix client `/api` double-prefixing, dev CSP `upgrade-insecure-requests`, JSON-LD `<` escaping, and production `/showcase` guard
- [x] Implement full interactive auth forms, consent withdrawal, and `setup.mjs` piped-stdin support
- [x] Install `@vitest/coverage-v8` & Playwright Chromium; verify `validate`, `test:coverage`, `build`, `test:e2e`, and `npm audit`
- [x] Execute isolated fresh-project generation tests across 3 configurations and clean up temp copy
- [x] Deliver `AUDIT_REPORT.md`, `TEMPLATE_GUIDE.md`, `RELEASE_CHECKLIST.md`, and `LICENSE`
- [x] Complete final release gate verification (per-session refresh isolation, production `next start`, fail-closed auth, consent withdrawal, setup idempotency, repo scan)
