'use client';

import { useWebStorage } from './useStorage';

export function useLocalStorage<T>(key: string, initialValue: T) {
  return useWebStorage<T>('local', key, initialValue);
}
