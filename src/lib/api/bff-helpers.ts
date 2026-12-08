import 'server-only';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerEnv } from '@/config/env.server';
import { AppApiError, normalizeApiError } from './errors';
import { verifySameOrigin } from '@/lib/security/csrf';
import { checkRateLimit, getClientIdentifier } from '@/lib/security/rate-limit';

export function guardBffRequest(request: Request, scope: string): NextResponse | null {
  if (!verifySameOrigin(request)) {
    return NextResponse.json(
      { success: false, code: 'CSRF_ORIGIN_MISMATCH', message: 'Invalid request origin.' },
      { status: 403 },
    );
  }

  const serverEnv = getServerEnv();
  const clientId = getClientIdentifier(request);
  const rate = checkRateLimit(`${scope}:${clientId}`, {
    maxRequests: serverEnv.RATE_LIMIT_MAX_REQUESTS,
    windowMs: serverEnv.RATE_LIMIT_WINDOW_MS,
  });

  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests. Please try again later.',
      },
      { status: 429 },
    );
  }

  return null;
}

export async function parseJsonBody<T>(
  request: Request,
  schema: z.ZodType<T>,
): Promise<{ data: T } | { errorResponse: NextResponse }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return {
      errorResponse: NextResponse.json(
        { success: false, code: 'INVALID_JSON', message: 'Invalid JSON request body.' },
        { status: 400 },
      ),
    };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      errorResponse: NextResponse.json(
        {
          success: false,
          code: 'VALIDATION_ERROR',
          message: 'Validation failed.',
          fieldErrors: parsed.error.issues.map((issue) => ({
            field: issue.path.join('.') || 'body',
            message: issue.message,
          })),
        },
        { status: 422 },
      ),
    };
  }

  return { data: parsed.data };
}

export function toSafeErrorResponse(error: unknown): NextResponse {
  const normalized = error instanceof AppApiError ? error : normalizeApiError(error);
  const { NODE_ENV } = getServerEnv();
  const message =
    NODE_ENV === 'production' && normalized.status >= 500
      ? 'An unexpected server error occurred.'
      : normalized.message;

  return NextResponse.json(
    {
      success: false,
      code: normalized.code,
      message,
      correlationId: normalized.correlationId,
      fieldErrors: normalized.fieldErrors,
    },
    { status: normalized.status >= 400 && normalized.status < 600 ? normalized.status : 500 },
  );
}
