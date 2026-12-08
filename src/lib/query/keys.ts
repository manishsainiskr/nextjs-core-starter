import type { PaginationParams } from '@/types/api';

/**
 * Centralized TanStack Query key factory.
 * Keeps cache keys deterministic and easy to invalidate by scope.
 */
export const queryKeys = {
  auth: {
    all: ['auth'] as const,
    session: () => [...queryKeys.auth.all, 'session'] as const,
  },
  resource: (name: string) => ({
    all: [name] as const,
    lists: () => [name, 'list'] as const,
    list: (params?: PaginationParams & Record<string, unknown>) =>
      [name, 'list', params ?? {}] as const,
    details: () => [name, 'detail'] as const,
    detail: (id: string | number) => [name, 'detail', String(id)] as const,
  }),
} as const;
