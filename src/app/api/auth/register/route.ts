import { NextResponse } from 'next/server';
import { z } from 'zod';
import { featureFlags } from '@/config/features';
import { guardBffRequest, parseJsonBody, toSafeErrorResponse } from '@/lib/api/bff-helpers';
import { getAuthAdapter } from '@/lib/auth';
import { setSessionCookies } from '@/lib/auth/session';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export async function POST(request: Request) {
  if (!featureFlags.registration) {
    return NextResponse.json(
      { success: false, code: 'FEATURE_DISABLED', message: 'Registration is disabled.' },
      { status: 403 },
    );
  }

  const blocked = guardBffRequest(request, 'auth:register');
  if (blocked) return blocked;

  const parsed = await parseJsonBody(request, registerSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const adapter = getAuthAdapter();
    const result = await adapter.register(parsed.data);
    await setSessionCookies(result.tokens);

    return NextResponse.json({
      success: true,
      data: { user: result.user },
    });
  } catch (error) {
    return toSafeErrorResponse(error);
  }
}
