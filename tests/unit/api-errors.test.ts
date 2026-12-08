import { AxiosError, AxiosHeaders } from 'axios';
import { describe, expect, it } from 'vitest';
import { AppApiError, normalizeApiError } from '@/lib/api/errors';

describe('API Error Normalization', () => {
  it('normalizes Axios 422 validation errors with field errors', () => {
    const axiosError = new AxiosError(
      'Unprocessable Entity',
      'ERR_BAD_REQUEST',
      undefined,
      undefined,
      {
        status: 422,
        statusText: 'Unprocessable Entity',
        headers: new AxiosHeaders({ 'x-correlation-id': 'corr-123' }),
        config: { headers: new AxiosHeaders() },
        data: {
          code: 'VALIDATION_FAILED',
          message: 'Invalid input',
          fieldErrors: [{ field: 'email', message: 'Must be valid email' }],
        },
      },
    );

    const normalized = normalizeApiError(axiosError);
    expect(normalized).toBeInstanceOf(AppApiError);
    expect(normalized.status).toBe(422);
    expect(normalized.code).toBe('VALIDATION_FAILED');
    expect(normalized.correlationId).toBe('corr-123');
    expect(normalized.fieldErrors).toHaveLength(1);
  });

  it('normalizes timeout errors to 504', () => {
    const timeoutError = new AxiosError('timeout of 15000ms exceeded', 'ECONNABORTED');
    const normalized = normalizeApiError(timeoutError, 'fallback-id');
    expect(normalized.status).toBe(504);
    expect(normalized.isTimeout).toBe(true);
    expect(normalized.correlationId).toBe('fallback-id');
  });

  it('normalizes network errors to status 0', () => {
    const networkError = new AxiosError('Network Error', 'ERR_NETWORK');
    const normalized = normalizeApiError(networkError);
    expect(normalized.status).toBe(0);
    expect(normalized.isNetworkError).toBe(true);
  });
});
