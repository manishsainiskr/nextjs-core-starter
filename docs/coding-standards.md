# Coding Standards

- TypeScript `strict: true` and `noUncheckedIndexedAccess: true`; `@typescript-eslint/no-explicit-any: error`.
- Prefer Server Components by default; add `'use client'` only where browser APIs, hooks, or interactivity are required.
- Format with Prettier (`npm run format`) and lint with ESLint (`npm run lint`).
- Conventional Commits enforced via Commitlint + Husky (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`).
