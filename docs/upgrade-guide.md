# Upgrade Guide

1. Review `CHANGELOG.md` for breaking changes between releases.
2. Update dependencies carefully and verify compatibility with `npm run validate` and `npm run build`.
3. Compare `.env.example` with your `.env.local` using `node scripts/validate-env.mjs`.
