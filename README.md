# nextjs-core-starter

Enterprise-grade, production-ready, modular, and reusable Next.js App Router starter kit. Designed to eliminate repetitive setup across business websites, SaaS platforms, admin dashboards, customer portals, e-commerce storefronts, and content-driven applications without any hardcoded business logic.

## Core Stack

- **Framework**: Next.js (App Router), React, TypeScript (`strict: true`)
- **Styling & UI**: Tailwind CSS v4, Shadcn/UI primitives, Lucide React, `next-themes`, Sonner
- **Data & Forms**: TanStack Query, Axios, Native Fetch, React Hook Form, Zod
- **Optional Modules**: `next-intl` (en/hi + formatting), Zustand, PWA manifest, GA4/GTM/Pixel analytics gated by Cookie Consent
- **Quality & Testing**: ESLint, Prettier, Husky, `lint-staged`, Commitlint, Vitest, React Testing Library, MSW, Playwright
- **DevOps**: Multi-stage non-root `Dockerfile`, `docker-compose.yml`, GitHub Actions CI

## Creating a New Project from This Template

1. On GitHub, click **Use this template** -> **Create a new repository**.
2. Clone your new repository and install dependencies:
   ```bash
   git clone <your-repo-url>
   cd <your-repo-name>
   npm ci
   ```
3. Run the interactive setup script to configure branding, URLs, backend API, and feature flags:
   ```bash
   npm run setup
   ```
4. Validate your environment, types, lint, and tests:
   ```bash
   npm run validate
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## Spring Boot Backend Integration

The starter kit ships with a `springBootApiAdapter` (`src/lib/api/adapter.ts`) and `springBootAuthAdapter` (`src/lib/auth/spring-boot-adapter.ts`):

1. Set `AUTH_ADAPTER="spring-boot"` and `API_BASE_URL="https://api.example.com/api"` in `.env.local`.
2. Ensure your Spring Boot API exposes:
   - `POST /auth/login` -> `{ success: true, data: { user, tokens: { accessToken, refreshToken, expiresInSeconds } } }`
   - `POST /auth/refresh` -> `{ success: true, data: { accessToken, refreshToken, expiresInSeconds } }`
   - `GET /auth/me` -> `{ success: true, data: user }`
   - `POST /auth/logout`
3. Tokens are stored in `HttpOnly` cookies via Next.js BFF Route Handlers (`/api/auth/*`)—never in `localStorage`.

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` / `npm run lint:fix` — Run ESLint
- `npm run format` / `npm run format:check` — Run Prettier
- `npm run typecheck` — Generate Next.js route types and run `tsc --noEmit`
- `npm run test` / `npm run test:coverage` — Run Vitest unit & integration tests
- `npm run test:e2e` — Run Playwright E2E tests
- `npm run analyze` — Run bundle analyzer build
- `npm run setup` — Interactive project setup
- `npm run generate:feature -- <name>` — Scaffold a new feature module
- `npm run validate` — Run env validation, typecheck, lint, format check, and unit tests

## Documentation

See the [`docs/`](./docs) directory for detailed guides on architecture, configuration, authentication, API integration, components, security, SEO, analytics, testing, and deployment.
