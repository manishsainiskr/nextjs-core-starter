'use client';

import { useWebStorage } from './useStorage';

export function useSessionStorage<T>(key: string, initialValue: T) {
  return useWebStorage<T>('session', key, initialValue);
}
