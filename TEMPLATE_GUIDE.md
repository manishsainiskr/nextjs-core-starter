# Template Usage Guide (`nextjs-core-starter`)

This guide explains how to create, configure, and ship a new production project from the `nextjs-core-starter` GitHub template.

## 1. Create a Repository from Template

1. On GitHub, click **Use this template** -> **Create a new repository**.
2. Clone your repository locally:
   ```bash
   git clone <your-repo-url>
   cd <your-repo-name>
   npm ci
   ```

## 2. Configure Your Project

Run the interactive setup script:

```bash
npm run setup
```

You will be prompted for:

- Package name, application title, and description
- Website URL and backend API base URL
- Feature flags (authentication, dark mode, analytics, i18n)
- Default locale and currency

This updates `package.json`, `messages/en.json`, and generates `.env.local` from `.env.example` without overwriting an existing `.env.local` unless confirmed.

## 3. Configure Production Secrets

Before deploying to production:

1. Generate a strong `AUTH_SESSION_SECRET` (minimum 32 random characters).
2. Set `AUTH_ADAPTER="spring-boot"` (mock authentication is blocked in production).
3. Set `API_BASE_URL` to your production backend URL.
4. Set `NEXT_PUBLIC_APP_URL` to your canonical HTTPS domain.

## 4. Build Business Features

Generate modular, type-safe feature folders using:

```bash
npm run generate:feature -- <feature-name>
```

Each generated feature under `src/features/<feature-name>/` includes `components/`, `hooks/`, `services/`, `schemas/`, `types/`, `constants/`, `tests/`, and `index.ts`.

## 5. Verify Before Committing

```bash
npm run validate
npm run build
```
