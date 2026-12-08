import { NextResponse } from 'next/server';
import { z } from 'zod';
import { featureFlags } from '@/config/features';
import { guardBffRequest, parseJsonBody, toSafeErrorResponse } from '@/lib/api/bff-helpers';
import { getAuthAdapter } from '@/lib/auth';

const forgotPasswordSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
});

export async function POST(request: Request) {
  if (!featureFlags.forgotPassword) {
    return NextResponse.json(
      { success: false, code: 'FEATURE_DISABLED', message: 'Password reset is disabled.' },
      { status: 403 },
    );
  }

  const blocked = guardBffRequest(request, 'auth:forgot-password');
  if (blocked) return blocked;

  const parsed = await parseJsonBody(request, forgotPasswordSchema);
  if ('errorResponse' in parsed) return parsed.errorResponse;

  try {
    const adapter = getAuthAdapter();
    await adapter.forgotPassword(parsed.data);
    return NextResponse.json({
      success: true,
      data: { message: 'If the email exists, a reset link has been sent.' },
    });
  } catch (error) {
    return toSafeErrorResponse(error);
  }
}
