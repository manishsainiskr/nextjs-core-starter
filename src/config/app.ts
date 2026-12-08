import { env } from './env';

export const appConfig = {
  name: env.NEXT_PUBLIC_APP_NAME,
  description: env.NEXT_PUBLIC_APP_DESCRIPTION,
  url: env.NEXT_PUBLIC_APP_URL,
  environment: env.NEXT_PUBLIC_APP_ENV,
  locale: env.NEXT_PUBLIC_APP_LOCALE,
  currency: env.NEXT_PUBLIC_APP_CURRENCY,
  timezone: env.NEXT_PUBLIC_APP_TIMEZONE,
  isProduction: env.NEXT_PUBLIC_APP_ENV === 'production' || process.env.NODE_ENV === 'production',
  isDevelopment: env.NEXT_PUBLIC_APP_ENV === 'development',
  supportedLocales: ['en', 'hi'] as const,
} as const;

export type SupportedLocale = (typeof appConfig.supportedLocales)[number];
