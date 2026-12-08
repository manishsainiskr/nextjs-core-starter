# Troubleshooting

- **PowerShell `npm.ps1` execution policy error on Windows**: Run `npm.cmd` instead of `npm`, or set `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- **`typecheck` fails on new routes**: Run `npm run typecheck` (which executes `next typegen && tsc --noEmit`) to regenerate `.next/types`.
- **Auth redirects loop**: Ensure `AUTH_COOKIE_NAME` matches between `src/proxy.ts` and `src/config/env.server.ts`, and verify `AUTH_ADAPTER` is set to `mock` when no backend is running.
