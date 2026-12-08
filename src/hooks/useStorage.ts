'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';

export type StorageKind = 'local' | 'session';

const emptySubscribe = () => () => {};

function getStorage(kind: StorageKind): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }
  return kind === 'local' ? window.localStorage : window.sessionStorage;
}

/**
 * SSR-safe Web Storage hook avoiding hydration mismatches.
 */
export function useWebStorage<T>(kind: StorageKind, key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    const storage = getStorage(kind);
    if (!storage) {
      return;
    }
    try {
      const raw = storage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw) as T;
        queueMicrotask(() => setStoredValue(parsed));
      }
    } catch {
      // Ignore malformed JSON in storage
    }
  }, [kind, key]);

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        const storage = getStorage(kind);
        if (storage) {
          try {
            storage.setItem(key, JSON.stringify(next));
          } catch {
            // Ignore quota errors
          }
        }
        return next;
      });
    },
    [kind, key],
  );

  const removeValue = useCallback(() => {
    setStoredValue(initialValue);
    const storage = getStorage(kind);
    if (storage) {
      storage.removeItem(key);
    }
  }, [kind, key, initialValue]);

  return { value: storedValue, setValue, removeValue, isHydrated };
}
