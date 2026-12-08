'use client';

import { useEffect, useRef, useState } from 'react';

export function useThrottle<T>(value: T, intervalMs = 300): T {
  const [throttledValue, setThrottledValue] = useState<T>(value);
  const lastExecutedRef = useRef<number>(0);

  useEffect(() => {
    const now = Date.now();
    const remaining = intervalMs - (now - lastExecutedRef.current);

    if (remaining <= 0) {
      lastExecutedRef.current = now;
      const frame = requestAnimationFrame(() => setThrottledValue(value));
      return () => cancelAnimationFrame(frame);
    }

    const timer = setTimeout(() => {
      lastExecutedRef.current = Date.now();
      setThrottledValue(value);
    }, remaining);

    return () => clearTimeout(timer);
  }, [value, intervalMs]);

  return throttledValue;
}
