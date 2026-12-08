# Release Checklist (`v1.0.0`)

## Security & Authentication

- [x] `AUTH_ADAPTER="mock"` and missing/invalid adapters fail closed in production.
- [x] Concurrent refresh is isolated per `sessionKey` (multi-user regression tested).
- [x] Refresh tokens are stored in `HttpOnly`, `SameSite=Lax` cookies (`Secure` in production), never `localStorage`.
- [x] Authenticated responses use `no-store` caching; never stored in shared public caches.
- [x] Protected routes enforce server-side session verification (`getCurrentSession()` + `redirect()`).
- [x] Open-redirect, CSRF origin, rate limiting, CSP, and JSON-LD `<` escaping are active.
- [x] `/showcase` returns `404` in production and is excluded from `/sitemap.xml`.

## Quality & Automated Testing

- [x] `npm run validate` passes (`validate-env.mjs`, `typecheck`, `lint`, `format:check`, `test`: 18 files, 35 tests).
- [x] `npm run test:coverage` passes (Stmts 26.82%, Branches 25.38%, Funcs 26.64%, Lines 26.75%).
- [x] `npm run build` and `npm run start` production verification pass.
- [x] `npm run test:e2e` passes in Chromium (3/3).
- [x] `npm audit` reports 0 vulnerabilities.

## Template, Licensing & Documentation

- [x] `.env.example` is complete and contains no real secrets; repo scan clean.
- [x] `README.md`, `TEMPLATE_GUIDE.md`, `CHANGELOG.md`, and `docs/` match implementation.
- [x] Fresh project generation, `npm ci` after rename, and setup idempotency pass across 3 configs.
- [ ] Owner approval of MIT `LICENSE` and GitHub **Template repository** publishing.
