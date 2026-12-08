import axios from 'axios';
import type { ApiErrorPayload, ApiFieldError } from '@/types/api';

const DEFAULT_STATUS_MESSAGES: Record<number, string> = {
  400: 'The request was invalid. Please check your input.',
  401: 'Your session has expired or you are not authenticated.',
  403: 'You do not have permission to perform this action.',
  404: 'The requested resource was not found.',
  409: 'A conflict occurred with the current state of the resource.',
  422: 'Validation failed. Please review the highlighted fields.',
  429: 'Too many requests. Please wait a moment and try again.',
  500: 'An unexpected server error occurred. Please try again later.',
  502: 'Upstream service is temporarily unavailable.',
  503: 'Service is temporarily unavailable. Please try again later.',
  504: 'The request timed out. Please try again.',
};

export class AppApiError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly correlationId?: string;
  public readonly fieldErrors?: ApiFieldError[];
  public readonly isNetworkError: boolean;
  public readonly isTimeout: boolean;

  constructor(options: {
    message: string;
    status: number;
    code: string;
    correlationId?: string;
    fieldErrors?: ApiFieldError[];
    isNetworkError?: boolean;
    isTimeout?: boolean;
  }) {
    super(options.message);
    this.name = 'AppApiError';
    this.status = options.status;
    this.code = options.code;
    this.correlationId = options.correlationId;
    this.fieldErrors = options.fieldErrors;
    this.isNetworkError = Boolean(options.isNetworkError);
    this.isTimeout = Boolean(options.isTimeout);
  }

  toPayload(): ApiErrorPayload {
    return {
      status: this.status,
      code: this.code,
      message: this.message,
      correlationId: this.correlationId,
      fieldErrors: this.fieldErrors,
      timestamp: new Date().toISOString(),
    };
  }
}

export function getDefaultMessageForStatus(status: number): string {
  return DEFAULT_STATUS_MESSAGES[status] ?? 'An unexpected error occurred.';
}

function extractFieldErrors(raw: unknown): ApiFieldError[] | undefined {
  if (!raw || typeof raw !== 'object') {
    return undefined;
  }

  const record = raw as Record<string, unknown>;
  if (Array.isArray(record.fieldErrors)) {
    return record.fieldErrors.filter(
      (item): item is ApiFieldError =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as ApiFieldError).field === 'string' &&
        typeof (item as ApiFieldError).message === 'string',
    );
  }

  if (Array.isArray(record.errors)) {
    return record.errors
      .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
      .map((item) => ({
        field: String(item.field ?? item.property ?? 'unknown'),
        message: String(item.message ?? item.defaultMessage ?? 'Invalid value'),
        code: typeof item.code === 'string' ? item.code : undefined,
      }));
  }

  return undefined;
}

export function normalizeApiError(error: unknown, fallbackCorrelationId?: string): AppApiError {
  if (error instanceof AppApiError) {
    return error;
  }

  if (axios.isCancel(error)) {
    return new AppApiError({
      message: 'Request was cancelled.',
      status: 499,
      code: 'REQUEST_CANCELLED',
      correlationId: fallbackCorrelationId,
    });
  }

  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const isTimeout = error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT';
    const isNetworkError = !error.response && !isTimeout;
    const data = error.response?.data as Record<string, unknown> | undefined;
    const headerCorrelationId =
      typeof error.response?.headers?.['x-correlation-id'] === 'string'
        ? error.response.headers['x-correlation-id']
        : undefined;

    if (isTimeout) {
      return new AppApiError({
        message: 'The request timed out. Please try again.',
        status: 504,
        code: 'REQUEST_TIMEOUT',
        correlationId: headerCorrelationId ?? fallbackCorrelationId,
        isTimeout: true,
      });
    }

    if (isNetworkError) {
      return new AppApiError({
        message: 'Unable to reach the server. Please check your network connection.',
        status: 0,
        code: 'NETWORK_ERROR',
        correlationId: fallbackCorrelationId,
        isNetworkError: true,
      });
    }

    const message =
      (typeof data?.message === 'string' && data.message.trim().length > 0
        ? data.message
        : undefined) ?? getDefaultMessageForStatus(status);

    const code =
      typeof data?.code === 'string' && data.code.trim().length > 0
        ? data.code
        : `HTTP_${status || 500}`;

    return new AppApiError({
      message,
      status: status || 500,
      code,
      correlationId:
        (typeof data?.correlationId === 'string' ? data.correlationId : undefined) ??
        headerCorrelationId ??
        fallbackCorrelationId,
      fieldErrors: extractFieldErrors(data),
    });
  }

  if (error instanceof DOMException && error.name === 'AbortError') {
    return new AppApiError({
      message: 'The request was aborted or timed out.',
      status: 504,
      code: 'REQUEST_ABORTED',
      correlationId: fallbackCorrelationId,
      isTimeout: true,
    });
  }

  if (error instanceof Error) {
    return new AppApiError({
      message: error.message || 'An unexpected error occurred.',
      status: 500,
      code: 'INTERNAL_ERROR',
      correlationId: fallbackCorrelationId,
    });
  }

  return new AppApiError({
    message: 'An unexpected error occurred.',
    status: 500,
    code: 'UNKNOWN_ERROR',
    correlationId: fallbackCorrelationId,
  });
}
