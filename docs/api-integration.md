# API Integration

## Server-Side (`serverFetch`)

Located in `src/lib/api/server-client.ts` (`server-only`):

- Attaches `x-correlation-id` and `x-api-version` headers.
- Enforces request timeouts via `AbortController`.
- Retries **only** idempotent methods (`GET`, `HEAD`, `OPTIONS`) on transient status codes (`408`, `429`, `502`, `503`, `504`).
- Defaults to `cache: 'no-store'` for authenticated/personalized requests.

## Client-Side (`apiClient` / `apiRequest`)

Located in `src/lib/api/client.ts`:

- Uses Axios with `withCredentials: true`.
- Normalizes all HTTP (`400`–`500`), timeout, cancellation, and network errors into `AppApiError`.
- Supports multipart file uploads with progress callbacks via `uploadFiles()`.

## Backend Response Adapter

`springBootApiAdapter` (`src/lib/api/adapter.ts`) unwraps both `{ success, data }` envelopes and Spring Data `Page<T>` pagination payloads into a unified `PaginatedResponse<T>`.
