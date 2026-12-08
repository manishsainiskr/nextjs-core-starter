# Production Readiness Audit Report — `nextjs-core-starter`

**Audit Date**: 2026-12-07  
**Target Release**: `v1.0.0`  
**Status**: **APPROVED FOR v1.0.0** (pending owner license approval & external Docker/Spring Boot verification)

---

## 1. Executive Summary

A full-stack architectural, security, QA, performance, and DevOps audit and final release gate verification were conducted on `nextjs-core-starter`. All identified defects were fixed, per-session refresh isolation and fail-closed production authentication were verified with regression tests, production `next build` + `next start` was verified live, and isolated fresh-project generation was verified across public, mock-auth, and Spring Boot configurations.

---

## 2. Feature Flag Matrix

| Feature Flag      | Status               | Implementation & Verification Notes                                                                                        |
| ----------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `auth`            | Implemented & Tested | BFF `/api/auth/*`, `HttpOnly` cookies, `proxy.ts`, server-side `/dashboard` guard, Playwright E2E                          |
| `registration`    | Implemented & Tested | `/register` form + `/api/auth/register` gated by flag (`403` / `notFound()`)                                               |
| `forgotPassword`  | Implemented & Tested | `/forgot-password`, `/reset-password` forms + BFF routes gated by flag                                                     |
| `rbac`            | Implemented & Tested | `hasRole`, `hasAnyRole`, `hasPermission`, `hasAllPermissions`, `<PermissionGuard>`                                         |
| `darkMode`        | Implemented & Tested | `next-themes` provider + `<ThemeSwitcher />` + CSS variables                                                               |
| `analytics`       | Implemented & Tested | Provider-independent `trackEvent`/`trackPageView`, GA4/GTM scripts gated by consent                                        |
| `cookieConsent`   | Implemented & Tested | `<CookieConsent />`, `<CookieSettingsButton />`, `resetConsentPreferences()` stops tracking                                |
| `i18n`            | Partial (Foundation) | `next-intl` installed, `messages/en.json` & `hi.json`, `Intl` formatters, RTL helpers; localized route prefixing not wired |
| `maintenanceMode` | Implemented          | `src/proxy.ts` redirects non-health traffic to `/maintenance` when enabled                                                 |
| `pwa`             | Implemented          | Dynamic `src/app/manifest.ts` gated by `featureFlags.pwa`; service worker not included                                     |
| `notifications`   | Implemented          | `sonner` `<Toaster />` gated by `featureFlags.notifications`                                                               |
| `errorMonitoring` | Partial (Foundation) | `src/instrumentation.ts` logs startup/errors; live Sentry SDK transport not wired                                          |
| `socialLogin`     | Planned              | Flag defined in `features.ts` & `.env.example`; OAuth providers not implemented                                            |
| `twoFactor`       | Planned              | Flag defined in `features.ts` & `.env.example`; 2FA verification flow not implemented                                      |
| `animations`      | Planned              | Flag defined in `features.ts` & `.env.example`; `prefers-reduced-motion` CSS implemented                                   |

---

## 3. Audit & Release Gate Findings and Applied Fixes

### High Findings (Fixed)

1. **Mock Authentication Allowed in Production (`src/lib/auth/index.ts`)**
   - **Fix**: Fail-closed guard throws if `NODE_ENV === 'production'` or `NEXT_PUBLIC_APP_ENV === 'production'` and `AUTH_ADAPTER !== 'spring-boot'` (including omitted or invalid `AUTH_ADAPTER`). Verified in `tests/unit/auth-production-guard.test.ts`.
2. **Per-User/Session Concurrent Token Refresh Isolation (`src/lib/auth/refresh.ts`)**
   - **Fix**: Replaced single global promise with `Map<string, Promise<boolean>>` keyed by `sessionKey` so concurrent refreshes for different users/sessions cannot coalesce or leak. Verified with multi-user regression test in `tests/unit/auth-refresh.test.ts`.
3. **`/api/api/*` Double-Prefixing in Client Axios (`src/lib/api/client.ts`)**
   - **Fix**: Stripped duplicate `baseURL` prefix in request interceptor. Verified via Playwright E2E login/logout flow.
4. **`upgrade-insecure-requests` CSP Breaking HTTP Localhost (`next.config.ts`)**
   - **Fix**: Enabled `upgrade-insecure-requests` only in production (`!isDev`).
5. **Placeholder Auth Pages & Missing Server-Side Dashboard Guard (`src/app/(auth)/*`, `src/app/(protected)/dashboard/page.tsx`)**
   - **Fix**: Added React Hook Form + Zod forms and server-side `getCurrentSession()` redirect enforcement on `/dashboard`.

### Medium / Low Findings (Fixed)

6. **`appConfig.isProduction` Ignored `NODE_ENV === 'production'` (`src/config/app.ts`)**
   - **Fix**: Updated `isProduction` to check `env.NEXT_PUBLIC_APP_ENV === 'production' || process.env.NODE_ENV === 'production'`, ensuring `/showcase` returns `404` and `/sitemap.xml` excludes `/showcase` in `next start` production mode.
7. **Conditional Standalone Output (`next.config.ts`, `Dockerfile`)**
   - **Fix**: Gated `output: 'standalone'` behind `NEXT_STANDALONE=true` (set in `Dockerfile`) so standard `npm run build` + `npm run start` runs cleanly without warnings.
8. **Setup Lockfile Name Sync & Piped Stdin (`scripts/setup.mjs`)**
   - **Fix**: Synced `package-lock.json` `name` and `packages[""].name` with `package.json`, updated `messages/en.json`, and added non-TTY piped-stdin support.
9. **JSON-LD `<` Escaping, Consent Withdrawal, and `@vitest/coverage-v8`**
   - **Fix**: Escaped `<` as `\u003c` in `JsonLd.tsx`, added `<CookieSettingsButton />` + `resetConsentPreferences()` (verified to stop subsequent tracking), and installed `@vitest/coverage-v8`.

---

## 4. Test Execution & Coverage Results

- **`npm run validate`**: **Passed** (`validate-env.mjs`: 43 keys, `next typegen && tsc --noEmit`: 0 errors, `eslint .`: 0 errors / 0 warnings, `prettier --check .`: passed, `vitest run`: **18/18 files, 35/35 tests passed**).
- **`npm run test:coverage`**: **Passed** (v8 coverage across all `src/` files):
  - **Statements**: `26.82%`
  - **Branches**: `25.38%`
  - **Functions**: `26.64%`
  - **Lines**: `26.75%`
- **`npm run build` + `npm run start` (Production Mode)**: **Passed**
  - `/` -> `200`, `Content-Security-Policy` includes `upgrade-insecure-requests`, `/_next/static/*` -> `200`
  - `/api/health` -> `200`
  - `/api/auth/session` -> `200` with `Cache-Control: no-store, no-cache, must-revalidate`
  - `/showcase` -> `404`; `/sitemap.xml` excludes `/showcase`
- **`npm run test:e2e`**: **Passed** (3/3 Playwright Chromium E2E tests).

---

## 5. Dependency, Repo Scan & Fresh Project Generation

- **`npm audit`**: **0 vulnerabilities** across 731 dependencies.
- **Repo Scan**: 0 matches for secrets (`ghp_`, `sk_live_`, `AKIA...`, private keys) or machine-specific paths (`C:\Users`, `d:\workspace`); no `.env.local` present; clean Git repository (no commits yet).
- **License**: `LICENSE` added as **MIT License** (pending final owner approval).
- **Fresh Project Generation (`%TEMP%\starter-gate-test`, cleaned up afterward)**:
  - `npm ci` -> passed (0 vulnerabilities)
  - `npm run setup` (public-only `acme-public`, auth disabled, no auth secrets) -> `npm ci` after rename passed, `npm run build` passed
  - Setup idempotency (abort on overwrite `n`) -> preserved existing `acme-public` configuration
  - `npm run setup` (Config 2 `acme-portal`, mock auth) & Config 3 (`AUTH_ADAPTER="spring-boot"`) -> `npm run build` passed

---

## 6. Known Limitations & Unverified Items

- **In-Memory Rate Limiter**: `src/lib/security/rate-limit.ts` is single-instance in-memory; use Redis for multi-instance production.
- **Live Spring Boot Backend**: Verified with mocked adapters and unit tests; live backend integration is unverified locally.
- **Docker**: `Dockerfile` and `docker-compose.yml` are unverified locally (no Docker daemon installed).
- **Hosted GitHub Actions**: Verified workflow syntax locally; hosted CI runs upon push to GitHub.
