# Architecture Overview

`nextjs-core-starter` uses a **feature-based modular architecture** built on the Next.js App Router.

## Key Layers

1. **App Router (`src/app/`)**: Route groups `(public)`, `(auth)`, `(protected)`, and BFF Route Handlers (`api/`). Server Components are the default; Client Components are isolated to interactive leaves.
2. **Centralized Config (`src/config/`)**: All branding, routes, navigation, SEO, theme, API endpoints, and feature flags live here—never hardcoded in UI components.
3. **Core Infrastructure (`src/lib/`)**:
   - `api/` — Server Fetch client, Client Axios instance, error normalization, and backend response adapters.
   - `auth/` — Pluggable adapters (`mock`, `spring-boot`), HttpOnly cookie session helpers, single-flight refresh lock, and permission evaluators.
   - `security/` — Open-redirect validation, CSRF origin checks, rate limiting, and sensitive data masking.
   - `seo/`, `analytics/`, `logger/`, `query/`.
4. **UI & Hooks (`src/components/`, `src/hooks/`)**: Accessible Shadcn/UI primitives, domain-agnostic composites, and SSR-safe hooks.
5. **Features (`src/features/`)**: Self-contained business modules scaffolded via `npm run generate:feature -- <name>`.

## Architectural Decisions & Known Limitations

- **BFF Cookie Sessions**: Refresh tokens are stored in `HttpOnly` cookies via `/api/auth/*` routes rather than `localStorage`.
- **In-Memory Rate Limiter**: `src/lib/security/rate-limit.ts` uses an in-memory map suitable for single-instance/dev deployments; swap to Redis for multi-instance production scaling.
- **Standalone Build Output**: `next.config.ts` enables `output: 'standalone'` for minimal Docker images.
