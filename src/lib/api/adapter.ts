import type { ApiResponse, PaginatedResponse, PaginationMeta } from '@/types/api';

/**
 * Adapter contract allowing the frontend to consume diverse REST backend envelopes
 * (e.g., Spring Boot wrapped responses, Spring Data Page<T>, or flat REST JSON).
 */
export interface ApiResponseAdapter {
  unwrap<T>(payload: unknown, correlationId?: string): ApiResponse<T>;
  unwrapPaginated<T>(payload: unknown): PaginatedResponse<T>;
}

interface SpringPageShape<T> {
  content: T[];
  number?: number;
  size?: number;
  totalElements?: number;
  totalPages?: number;
  first?: boolean;
  last?: boolean;
}

function isSpringPage<T>(value: unknown): value is SpringPageShape<T> {
  return (
    Boolean(value) &&
    typeof value === 'object' &&
    Array.isArray((value as SpringPageShape<T>).content) &&
    typeof (value as SpringPageShape<T>).totalElements === 'number'
  );
}

export const springBootApiAdapter: ApiResponseAdapter = {
  unwrap<T>(payload: unknown, correlationId?: string): ApiResponse<T> {
    if (
      payload &&
      typeof payload === 'object' &&
      'data' in payload &&
      'success' in payload &&
      typeof (payload as ApiResponse<T>).success === 'boolean'
    ) {
      const typed = payload as ApiResponse<T>;
      return {
        success: typed.success,
        data: typed.data,
        message: typed.message,
        correlationId: typed.correlationId ?? correlationId,
      };
    }

    return {
      success: true,
      data: payload as T,
      correlationId,
    };
  },

  unwrapPaginated<T>(payload: unknown): PaginatedResponse<T> {
    const unwrapped = this.unwrap<unknown>(payload).data;

    if (isSpringPage<T>(unwrapped)) {
      const page = (unwrapped.number ?? 0) + 1;
      const pageSize = unwrapped.size ?? (unwrapped.content.length || 10);
      const totalItems = unwrapped.totalElements ?? unwrapped.content.length;
      const totalPages = unwrapped.totalPages ?? Math.max(1, Math.ceil(totalItems / pageSize));

      const meta: PaginationMeta = {
        page,
        pageSize,
        totalItems,
        totalPages,
        hasNextPage: unwrapped.last !== undefined ? !unwrapped.last : page < totalPages,
        hasPreviousPage: unwrapped.first !== undefined ? !unwrapped.first : page > 1,
      };

      return { items: unwrapped.content, meta };
    }

    if (
      unwrapped &&
      typeof unwrapped === 'object' &&
      Array.isArray((unwrapped as PaginatedResponse<T>).items) &&
      (unwrapped as PaginatedResponse<T>).meta
    ) {
      return unwrapped as PaginatedResponse<T>;
    }

    const items = Array.isArray(unwrapped) ? (unwrapped as T[]) : [];
    return {
      items,
      meta: {
        page: 1,
        pageSize: items.length || 10,
        totalItems: items.length,
        totalPages: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      },
    };
  },
};
