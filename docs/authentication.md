# Authentication & Authorization

## Flow

1. Client submits credentials to `POST /api/auth/login`.
2. The BFF route delegates to the active `AuthAdapter` (`mock` or `spring-boot`).
3. Access and refresh tokens are stored in `HttpOnly`, `SameSite=Lax` cookies (`Secure` in production).
4. On `401` responses from client Axios requests, `refreshSessionWithLock` coalesces concurrent refresh calls into a single `POST /api/auth/refresh` request and prevents infinite refresh loops.

## Authorization

- `src/proxy.ts` provides UX-level redirects for protected (`/dashboard/*`) and guest-only (`/login`, `/register`, etc.) routes.
- Always enforce real authorization on the backend and in Server Components (`getCurrentSession()`).
- Use `hasRole`, `hasPermission`, and `<PermissionGuard>` without hardcoding business-specific role names.
