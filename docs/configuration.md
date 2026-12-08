# Configuration

All environment variables are validated with Zod at startup.

## Public vs Server-Only Split

- **Public (`src/config/env.ts`)**: Only `NEXT_PUBLIC_*` variables. Safe for client bundles.
- **Server-Only (`src/config/env.server.ts`)**: Guarded by `import 'server-only'`. Contains `API_BASE_URL`, `AUTH_SESSION_SECRET`, `AUTH_ADAPTER`, and rate-limiting settings.

## Feature Flags

Controlled via `NEXT_PUBLIC_FEATURE_*` variables and exposed through `featureFlags` in `src/config/features.ts`. Disabled modules (e.g., analytics, i18n, dark mode, PWA) short-circuit before loading client scripts or making network requests.
