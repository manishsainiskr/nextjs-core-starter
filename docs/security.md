# Security

- **Security Headers**: Configured in `next.config.ts` (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`).
- **HttpOnly Cookies**: Refresh tokens are never stored in `localStorage`.
- **Open Redirect Protection**: `isSafeRedirectUrl()` and `sanitizeRedirectPath()` validate all redirect targets.
- **CSRF & Rate Limiting**: BFF routes validate same-origin (`verifySameOrigin`) and apply rate limiting (`checkRateLimit`).
- **No Unrestricted Proxy**: Only explicit BFF endpoints exist under `src/app/api/`.
- **Log Masking**: `maskSensitiveData()` redacts passwords, tokens, secrets, and cookies before logging.
