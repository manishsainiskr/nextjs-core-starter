import { describe, expect, it } from 'vitest';
import { springBootApiAdapter } from '@/lib/api/adapter';

describe('Spring Boot API Adapter', () => {
  it('unwraps standard envelope responses', () => {
    const result = springBootApiAdapter.unwrap<{ id: number }>(
      { success: true, data: { id: 42 }, message: 'ok' },
      'corr-1',
    );
    expect(result.success).toBe(true);
    expect(result.data.id).toBe(42);
    expect(result.correlationId).toBe('corr-1');
  });

  it('maps Spring Data Page<T> into PaginatedResponse<T>', () => {
    const paged = springBootApiAdapter.unwrapPaginated<{ name: string }>({
      success: true,
      data: {
        content: [{ name: 'Item A' }, { name: 'Item B' }],
        number: 0,
        size: 10,
        totalElements: 22,
        totalPages: 3,
        first: true,
        last: false,
      },
    });

    expect(paged.items).toHaveLength(2);
    expect(paged.meta).toEqual({
      page: 1,
      pageSize: 10,
      totalItems: 22,
      totalPages: 3,
      hasNextPage: true,
      hasPreviousPage: false,
    });
  });
});
