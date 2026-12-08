# Analytics & Cookie Consent

- **Provider-Independent Interface**: `trackPageView()`, `trackEvent()`, `trackButtonClick()`, and `trackFormSubmission()` in `src/lib/analytics/index.ts`.
- **Consent Gating**: Non-essential tracking scripts (`AnalyticsScripts.tsx`) only load and fire when `featureFlags.analytics` is `true` AND the user has granted analytics consent via `<CookieConsent />`.
- **Navigation Deduplication**: `AnalyticsScripts` tracks the last recorded URL to prevent duplicate page views during client-side navigation.
