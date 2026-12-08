import { env } from '@/config/env';

/**
 * Verifies same-origin for state-changing BFF requests (POST/PUT/PATCH/DELETE).
 */
export function verifySameOrigin(request: Request): boolean {
  const method = request.method.toUpperCase();
  if (method === 'GET' || method === 'HEAD' || method === 'OPTIONS') {
    return true;
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');

  if (!origin) {
    // Non-browser clients (e.g. curl/server-to-server) without Origin header
    return true;
  }

  try {
    const originHost = new URL(origin).host;
    if (host && originHost === host) {
      return true;
    }
    const appOrigin = new URL(env.NEXT_PUBLIC_APP_URL).origin;
    return origin === appOrigin;
  } catch {
    return false;
  }
}
