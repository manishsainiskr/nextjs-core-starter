import { NextResponse } from 'next/server';
import { z } from 'zod';
import { featureFlags } from '@/config/features';
import { guardBffRequest, parseJsonBody, toSafeErrorResponse } from '@/lib/api/bff-helpers';
import { getAuthAdapter } from '@/lib/auth';
import { setSessionCookies } from '@/lib/auth/session';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

export async function POST(request: Request) {
  if (!featureFlags.auth) {
    return NextResponse.json(
      { success: false, code: 'FEATURE_DISABLED', message: 'Authentication is disabled.' },
      { status: 403 },
    );
  }

  const blocked = guardBffRequest(request, 'auth:login');
  if (blocked) return blocked;

  const parsed = await parseJsonBody(request, loginSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const adapter = getAuthAdapter();
    const result = await adapter.login(parsed.data);
    await setSessionCookies(result.tokens);

    return NextResponse.json({
      success: true,
      data: { user: result.user },
    });
  } catch (error) {
    return toSafeErrorResponse(error);
  }
}
