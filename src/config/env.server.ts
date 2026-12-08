import 'server-only';
import { z } from 'zod';

/**
 * Server-only environment variables schema.
 * Importing this file in a Client Component will fail the build via `server-only`.
 */
const serverEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_BASE_URL: z.string().url().default('http://localhost:8080/api'),
  API_INTERNAL_SECRET: z.string().optional().default(''),

  AUTH_ADAPTER: z.enum(['mock', 'spring-boot']).default('mock'),
  AUTH_COOKIE_NAME: z.string().min(1).default('starter_access_token'),
  AUTH_REFRESH_COOKIE_NAME: z.string().min(1).default('starter_refresh_token'),
  AUTH_SESSION_SECRET: z.string().min(16).default('dev-only-session-secret-change-in-production'),
  AUTH_ACCESS_TOKEN_TTL_SECONDS: z.coerce.number().int().positive().default(900),
  AUTH_REFRESH_TOKEN_TTL_SECONDS: z.coerce.number().int().positive().default(604800),

  SENTRY_AUTH_TOKEN: z.string().optional().default(''),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),

  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().positive().default(60),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(60000),
  ALLOWED_REDIRECT_ORIGINS: z.string().default('http://localhost:3000'),
});

let cachedServerEnv: z.infer<typeof serverEnvSchema> | null = null;

/**
 * Parses and caches server-only environment variables on first access.
 */
export function getServerEnv() {
  if (cachedServerEnv) {
    return cachedServerEnv;
  }

  const parsed = serverEnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid server environment configuration: ${formatted}`);
  }

  cachedServerEnv = parsed.data;
  return cachedServerEnv;
}

export type ServerEnv = z.infer<typeof serverEnvSchema>;
