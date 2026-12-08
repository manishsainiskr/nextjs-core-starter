import 'server-only';
import { apiConfig } from '@/config/api';
import { getServerEnv } from '@/config/env.server';
import { springBootApiAdapter, type ApiResponseAdapter } from './adapter';
import { AppApiError, getDefaultMessageForStatus } from './errors';
import type { ApiResponse } from '@/types/api';

export interface ServerFetchOptions extends Omit<RequestInit, 'headers'> {
  headers?: Record<string, string>;
  timeoutMs?: number;
  correlationId?: string;
  accessToken?: string;
  adapter?: ApiResponseAdapter;
  /** Set true only for public, non-personalized cacheable GET requests. */
  allowSharedCache?: boolean;
}

function generateCorrelationId(): string {
  return crypto.randomUUID();
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isIdempotentMethod(method: string): boolean {
  return apiConfig.retry.idempotentMethods.includes(method.toUpperCase());
}

/**
 * Server-side Fetch API client for communicating with the upstream REST backend
 * (e.g., Java Spring Boot). Never caches personalized or authenticated requests.
 */
export async function serverFetch<T>(
  path: string,
  options: ServerFetchOptions = {},
): Promise<ApiResponse<T>> {
  const serverEnv = getServerEnv();
  const method = (options.method ?? 'GET').toUpperCase();
  const correlationId = options.correlationId ?? generateCorrelationId();
  const timeoutMs = options.timeoutMs ?? apiConfig.timeoutMs;
  const adapter = options.adapter ?? springBootApiAdapter;

  const normalizedBase = serverEnv.API_BASE_URL.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${normalizedBase}${normalizedPath}`;

  const headers: Record<string, string> = {
    Accept: 'application/json',
    [apiConfig.headers.correlationId]: correlationId,
    [apiConfig.headers.apiVersion]: apiConfig.version,
    ...options.headers,
  };

  if (options.body && !(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (options.accessToken) {
    headers.Authorization = `Bearer ${options.accessToken}`;
  }

  if (serverEnv.API_INTERNAL_SECRET) {
    headers['x-internal-secret'] = serverEnv.API_INTERNAL_SECRET;
  }

  const maxAttempts = isIdempotentMethod(method) ? apiConfig.retry.maxRetries + 1 : 1;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        ...options,
        method,
        headers,
        signal: options.signal ?? controller.signal,
        cache: options.allowSharedCache && !options.accessToken ? options.cache : 'no-store',
      });

      clearTimeout(timer);

      const responseCorrelationId =
        response.headers.get(apiConfig.headers.correlationId) ?? correlationId;

      const contentType = response.headers.get('content-type') ?? '';
      const isJson = contentType.includes('application/json');
      const body = isJson ? ((await response.json()) as unknown) : await response.text();

      if (!response.ok) {
        if (attempt < maxAttempts && apiConfig.retry.retryableStatuses.includes(response.status)) {
          await sleep(apiConfig.retry.baseDelayMs * attempt);
          continue;
        }

        const record =
          body && typeof body === 'object' ? (body as Record<string, unknown>) : undefined;
        throw new AppApiError({
          status: response.status,
          code:
            typeof record?.code === 'string' && record.code
              ? record.code
              : `HTTP_${response.status}`,
          message:
            typeof record?.message === 'string' && record.message
              ? record.message
              : getDefaultMessageForStatus(response.status),
          correlationId: responseCorrelationId,
        });
      }

      return adapter.unwrap<T>(body, responseCorrelationId);
    } catch (error) {
      clearTimeout(timer);
      lastError = error;

      if (error instanceof AppApiError) {
        throw error;
      }

      if (attempt < maxAttempts && isIdempotentMethod(method)) {
        await sleep(apiConfig.retry.baseDelayMs * attempt);
        continue;
      }

      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new AppApiError({
          status: 504,
          code: 'REQUEST_TIMEOUT',
          message: 'Upstream request timed out.',
          correlationId,
          isTimeout: true,
        });
      }

      throw new AppApiError({
        status: 502,
        code: 'UPSTREAM_ERROR',
        message: error instanceof Error ? error.message : 'Upstream service request failed.',
        correlationId,
        isNetworkError: true,
      });
    }
  }

  throw lastError;
}
