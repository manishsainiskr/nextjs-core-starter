import { env } from './env';

export const apiConfig = {
  publicBaseUrl: env.NEXT_PUBLIC_API_URL,
  version: env.NEXT_PUBLIC_API_VERSION,
  timeoutMs: env.NEXT_PUBLIC_API_TIMEOUT_MS,
  retry: {
    maxRetries: 2,
    baseDelayMs: 500,
    retryableStatuses: [408, 429, 502, 503, 504] as readonly number[],
    idempotentMethods: ['GET', 'HEAD', 'OPTIONS'] as readonly string[],
  },
  headers: {
    correlationId: 'x-correlation-id',
    apiVersion: 'x-api-version',
  },
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      refresh: '/auth/refresh',
      me: '/auth/me',
      forgotPassword: '/auth/forgot-password',
      resetPassword: '/auth/reset-password',
    },
    health: '/health',
  },
} as const;
