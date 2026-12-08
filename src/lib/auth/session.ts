import 'server-only';
import { cookies } from 'next/headers';
import { getServerEnv } from '@/config/env.server';
import { getAuthAdapter } from './index';
import type { AuthSession, AuthTokens } from './types';

function getCookieOptions(maxAgeSeconds: number) {
  const { NODE_ENV } = getServerEnv();
  return {
    httpOnly: true,
    secure: NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAgeSeconds,
  };
}

export async function getSessionTokens(): Promise<{
  accessToken?: string;
  refreshToken?: string;
}> {
  const serverEnv = getServerEnv();
  const cookieStore = await cookies();
  return {
    accessToken: cookieStore.get(serverEnv.AUTH_COOKIE_NAME)?.value,
    refreshToken: cookieStore.get(serverEnv.AUTH_REFRESH_COOKIE_NAME)?.value,
  };
}

export async function setSessionCookies(tokens: AuthTokens): Promise<void> {
  const serverEnv = getServerEnv();
  const cookieStore = await cookies();

  const accessTtl = tokens.expiresInSeconds ?? serverEnv.AUTH_ACCESS_TOKEN_TTL_SECONDS;
  cookieStore.set(serverEnv.AUTH_COOKIE_NAME, tokens.accessToken, getCookieOptions(accessTtl));
  cookieStore.set(
    serverEnv.AUTH_REFRESH_COOKIE_NAME,
    tokens.refreshToken,
    getCookieOptions(serverEnv.AUTH_REFRESH_TOKEN_TTL_SECONDS),
  );
}

export async function clearSessionCookies(): Promise<void> {
  const serverEnv = getServerEnv();
  const cookieStore = await cookies();
  cookieStore.delete(serverEnv.AUTH_COOKIE_NAME);
  cookieStore.delete(serverEnv.AUTH_REFRESH_COOKIE_NAME);
}

export async function getCurrentSession(): Promise<AuthSession> {
  const { accessToken } = await getSessionTokens();
  if (!accessToken) {
    return { authenticated: false, user: null };
  }

  try {
    const adapter = getAuthAdapter();
    const user = await adapter.getCurrentUser(accessToken);
    return { authenticated: true, user };
  } catch {
    return { authenticated: false, user: null };
  }
}
