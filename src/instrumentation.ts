import { logger } from '@/lib/logger';

export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    logger.info('Next.js server runtime initialized', {
      env: process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV,
      errorMonitoringEnabled: process.env.NEXT_PUBLIC_FEATURE_ERROR_MONITORING === 'true',
    });
  }
}

export function onRequestError(
  error: { digest?: string; message: string },
  request: { path: string; method: string },
) {
  logger.error('Unhandled request error', {
    path: request.path,
    method: request.method,
    digest: error.digest,
    message: error.message,
  });
}
