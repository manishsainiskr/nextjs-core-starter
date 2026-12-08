'use client';

import { useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import type { Route } from 'next';

export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setParams = useCallback(
    (updates: Record<string, string | number | null | undefined>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(updates)) {
        if (value === null || value === undefined || value === '') {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      }
      const queryString = next.toString();
      const target = queryString ? `${pathname}?${queryString}` : pathname;
      router.replace(target as Route);
    },
    [pathname, router, searchParams],
  );

  const getParam = useCallback((key: string) => searchParams.get(key), [searchParams]);

  return { searchParams, getParam, setParams };
}
