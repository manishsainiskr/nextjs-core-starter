import { NextResponse } from 'next/server';
import { featureFlags } from '@/config/features';
import { guardBffRequest, toSafeErrorResponse } from '@/lib/api/bff-helpers';
import { getAuthAdapter } from '@/lib/auth';
import { clearSessionCookies, getSessionTokens, setSessionCookies } from '@/lib/auth/session';

export async function POST(request: Request) {
  if (!featureFlags.auth) {
    return NextResponse.json(
      { success: false, code: 'FEATURE_DISABLED', message: 'Authentication is disabled.' },
      { status: 403 },
    );
  }

  const blocked = guardBffRequest(request, 'auth:refresh');
  if (blocked) return blocked;

  try {
    const { refreshToken } = await getSessionTokens();
    if (!refreshToken) {
      await clearSessionCookies();
      return NextResponse.json(
        { success: false, code: 'NO_REFRESH_TOKEN', message: 'No active refresh token.' },
        { status: 401 },
      );
    }

    const adapter = getAuthAdapter();
    const tokens = await adapter.refresh(refreshToken);
    await setSessionCookies(tokens);

    return NextResponse.json({ success: true, data: { refreshed: true } });
  } catch (error) {
    await clearSessionCookies();
    return toSafeErrorResponse(error);
  }
}
