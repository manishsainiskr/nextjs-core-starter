# Deployment Guide

## 1. Vercel

1. Connect the repository to Vercel.
2. Configure environment variables from `.env.example` (set `AUTH_SESSION_SECRET`, `API_BASE_URL`, `NEXT_PUBLIC_APP_URL`).
3. Build command: `npm run build`.

## 2. Docker

```bash
docker compose up --build -d
```

The multi-stage `Dockerfile` builds a standalone Next.js server running as a non-root `nextjs` user on port `3000` with a `/api/health` healthcheck.

## 3. Linux VPS (Node + PM2/systemd)

```bash
npm ci
npm run build
NODE_ENV=production node .next/standalone/server.js
```

## 4. Nginx Reverse Proxy

```nginx
server {
  listen 80;
  server_name example.com;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
