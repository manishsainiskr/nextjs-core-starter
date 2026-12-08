import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useDebounce } from '@/hooks/useDebounce';
import { useDisclosure } from '@/hooks/useDisclosure';
import { usePagination } from '@/hooks/usePagination';

describe('Reusable Custom Hooks', () => {
  it('useDebounce delays value updates', () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ val }) => useDebounce(val, 200), {
      initialProps: { val: 'a' },
    });
    expect(result.current).toBe('a');

    rerender({ val: 'ab' });
    expect(result.current).toBe('a');

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('ab');
    vi.useRealTimers();
  });

  it('useDisclosure toggles open state', () => {
    const { result } = renderHook(() => useDisclosure());
    expect(result.current.isOpen).toBe(false);
    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
  });

  it('usePagination clamps page boundaries', () => {
    const { result } = renderHook(() =>
      usePagination({ initialPage: 1, initialPageSize: 10, totalItems: 25 }),
    );
    expect(result.current.totalPages).toBe(3);
    act(() => result.current.goToPage(5));
    expect(result.current.page).toBe(3);
    act(() => result.current.goToPage(0));
    expect(result.current.page).toBe(1);
  });
});
