import { NextResponse } from 'next/server';
import { z } from 'zod';
import { featureFlags } from '@/config/features';
import { guardBffRequest, parseJsonBody, toSafeErrorResponse } from '@/lib/api/bff-helpers';
import { getAuthAdapter } from '@/lib/auth';

const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export async function POST(request: Request) {
  if (!featureFlags.forgotPassword) {
    return NextResponse.json(
      { success: false, code: 'FEATURE_DISABLED', message: 'Password reset is disabled.' },
      { status: 403 },
    );
  }

  const blocked = guardBffRequest(request, 'auth:reset-password');
  if (blocked) return blocked;

  const parsed = await parseJsonBody(request, resetPasswordSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const adapter = getAuthAdapter();
    await adapter.resetPassword(parsed.data);
    return NextResponse.json({
      success: true,
      data: { message: 'Password has been reset successfully.' },
    });
  } catch (error) {
    return toSafeErrorResponse(error);
  }
}
