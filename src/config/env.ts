import { z } from 'zod';

/**
 * Public (client-safe) environment variables schema.
 * Only NEXT_PUBLIC_* variables may be placed here.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default('Core Starter'),
  NEXT_PUBLIC_APP_DESCRIPTION: z
    .string()
    .min(1)
    .default('Enterprise-grade reusable Next.js starter kit'),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
  NEXT_PUBLIC_APP_LOCALE: z.string().min(2).default('en'),
  NEXT_PUBLIC_APP_CURRENCY: z.string().length(3).default('USD'),
  NEXT_PUBLIC_APP_TIMEZONE: z.string().min(1).default('UTC'),
  NEXT_PUBLIC_APP_ENV: z
    .enum(['development', 'staging', 'production', 'test'])
    .default('development'),

  NEXT_PUBLIC_API_URL: z.string().min(1).default('/api'),
  NEXT_PUBLIC_API_VERSION: z.string().min(1).default('v1'),
  NEXT_PUBLIC_API_TIMEOUT_MS: z.coerce.number().int().positive().default(15000),

  NEXT_PUBLIC_FEATURE_AUTH: z.string().default('true'),
  NEXT_PUBLIC_FEATURE_REGISTRATION: z.string().default('true'),
  NEXT_PUBLIC_FEATURE_FORGOT_PASSWORD: z.string().default('true'),
  NEXT_PUBLIC_FEATURE_SOCIAL_LOGIN: z.string().default('false'),
  NEXT_PUBLIC_FEATURE_TWO_FACTOR: z.string().default('false'),
  NEXT_PUBLIC_FEATURE_RBAC: z.string().default('true'),
  NEXT_PUBLIC_FEATURE_DARK_MODE: z.string().default('true'),
  NEXT_PUBLIC_FEATURE_I18N: z.string().default('false'),
  NEXT_PUBLIC_FEATURE_ANALYTICS: z.string().default('false'),
  NEXT_PUBLIC_FEATURE_COOKIE_CONSENT: z.string().default('true'),
  NEXT_PUBLIC_FEATURE_MAINTENANCE_MODE: z.string().default('false'),
  NEXT_PUBLIC_FEATURE_ERROR_MONITORING: z.string().default('false'),
  NEXT_PUBLIC_FEATURE_PWA: z.string().default('false'),
  NEXT_PUBLIC_FEATURE_NOTIFICATIONS: z.string().default('true'),
  NEXT_PUBLIC_FEATURE_ANIMATIONS: z.string().default('true'),

  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().optional().default(''),
  NEXT_PUBLIC_GTM_ID: z.string().optional().default(''),
  NEXT_PUBLIC_GOOGLE_ADS_ID: z.string().optional().default(''),
  NEXT_PUBLIC_META_PIXEL_ID: z.string().optional().default(''),
  NEXT_PUBLIC_SENTRY_DSN: z.string().optional().default(''),
});

const rawPublicEnv = {
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_DESCRIPTION: process.env.NEXT_PUBLIC_APP_DESCRIPTION,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_APP_LOCALE: process.env.NEXT_PUBLIC_APP_LOCALE,
  NEXT_PUBLIC_APP_CURRENCY: process.env.NEXT_PUBLIC_APP_CURRENCY,
  NEXT_PUBLIC_APP_TIMEZONE: process.env.NEXT_PUBLIC_APP_TIMEZONE,
  NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_API_VERSION: process.env.NEXT_PUBLIC_API_VERSION,
  NEXT_PUBLIC_API_TIMEOUT_MS: process.env.NEXT_PUBLIC_API_TIMEOUT_MS,
  NEXT_PUBLIC_FEATURE_AUTH: process.env.NEXT_PUBLIC_FEATURE_AUTH,
  NEXT_PUBLIC_FEATURE_REGISTRATION: process.env.NEXT_PUBLIC_FEATURE_REGISTRATION,
  NEXT_PUBLIC_FEATURE_FORGOT_PASSWORD: process.env.NEXT_PUBLIC_FEATURE_FORGOT_PASSWORD,
  NEXT_PUBLIC_FEATURE_SOCIAL_LOGIN: process.env.NEXT_PUBLIC_FEATURE_SOCIAL_LOGIN,
  NEXT_PUBLIC_FEATURE_TWO_FACTOR: process.env.NEXT_PUBLIC_FEATURE_TWO_FACTOR,
  NEXT_PUBLIC_FEATURE_RBAC: process.env.NEXT_PUBLIC_FEATURE_RBAC,
  NEXT_PUBLIC_FEATURE_DARK_MODE: process.env.NEXT_PUBLIC_FEATURE_DARK_MODE,
  NEXT_PUBLIC_FEATURE_I18N: process.env.NEXT_PUBLIC_FEATURE_I18N,
  NEXT_PUBLIC_FEATURE_ANALYTICS: process.env.NEXT_PUBLIC_FEATURE_ANALYTICS,
  NEXT_PUBLIC_FEATURE_COOKIE_CONSENT: process.env.NEXT_PUBLIC_FEATURE_COOKIE_CONSENT,
  NEXT_PUBLIC_FEATURE_MAINTENANCE_MODE: process.env.NEXT_PUBLIC_FEATURE_MAINTENANCE_MODE,
  NEXT_PUBLIC_FEATURE_ERROR_MONITORING: process.env.NEXT_PUBLIC_FEATURE_ERROR_MONITORING,
  NEXT_PUBLIC_FEATURE_PWA: process.env.NEXT_PUBLIC_FEATURE_PWA,
  NEXT_PUBLIC_FEATURE_NOTIFICATIONS: process.env.NEXT_PUBLIC_FEATURE_NOTIFICATIONS,
  NEXT_PUBLIC_FEATURE_ANIMATIONS: process.env.NEXT_PUBLIC_FEATURE_ANIMATIONS,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  NEXT_PUBLIC_GTM_ID: process.env.NEXT_PUBLIC_GTM_ID,
  NEXT_PUBLIC_GOOGLE_ADS_ID: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  NEXT_PUBLIC_META_PIXEL_ID: process.env.NEXT_PUBLIC_META_PIXEL_ID,
  NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
};

function parsePublicEnv() {
  const parsed = publicEnvSchema.safeParse(rawPublicEnv);
  if (!parsed.success) {
    const formatted = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid public environment configuration: ${formatted}`);
  }
  return parsed.data;
}

export const env = parsePublicEnv();
export type PublicEnv = z.infer<typeof publicEnvSchema>;
