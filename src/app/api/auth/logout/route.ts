import { NextResponse } from 'next/server';
import { guardBffRequest, toSafeErrorResponse } from '@/lib/api/bff-helpers';
import { getAuthAdapter } from '@/lib/auth';
import { clearSessionCookies, getSessionTokens } from '@/lib/auth/session';

export async function POST(request: Request) {
  const blocked = guardBffRequest(request, 'auth:logout');
  if (blocked) return blocked;

  try {
    const { accessToken, refreshToken } = await getSessionTokens();
    const adapter = getAuthAdapter();
    await adapter.logout(accessToken, refreshToken).catch(() => undefined);
    await clearSessionCookies();

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    return toSafeErrorResponse(error);
  }
}
