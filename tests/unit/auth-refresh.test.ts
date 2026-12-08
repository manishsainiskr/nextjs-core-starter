import { beforeEach, describe, expect, it, vi } from 'vitest';
import { refreshSessionWithLock, resetRefreshLockForTests } from '@/lib/auth/refresh';

describe('Concurrent Token Refresh Lock', () => {
  beforeEach(() => {
    resetRefreshLockForTests();
  });

  it('coalesces concurrent refresh calls for the same session into a single execution', async () => {
    const refreshFn = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 25));
      return true;
    });

    const results = await Promise.all([
      refreshSessionWithLock(refreshFn, 'session-1'),
      refreshSessionWithLock(refreshFn, 'session-1'),
      refreshSessionWithLock(refreshFn, 'session-1'),
    ]);

    expect(results).toEqual([true, true, true]);
    expect(refreshFn).toHaveBeenCalledTimes(1);
  });

  it('isolates concurrent refreshes across different users/sessions without cross-session leakage', async () => {
    const userARefresh = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
      return true;
    });
    const userBRefresh = vi.fn(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
      return false;
    });

    const [resA1, resB1, resA2] = await Promise.all([
      refreshSessionWithLock(userARefresh, 'user-a'),
      refreshSessionWithLock(userBRefresh, 'user-b'),
      refreshSessionWithLock(userARefresh, 'user-a'),
    ]);

    expect(resA1).toBe(true);
    expect(resA2).toBe(true);
    expect(resB1).toBe(false);
    expect(userARefresh).toHaveBeenCalledTimes(1);
    expect(userBRefresh).toHaveBeenCalledTimes(1);
  });

  it('returns false when refresh throws without poisoning subsequent calls', async () => {
    const failingRefresh = vi.fn(async () => {
      throw new Error('Refresh failed');
    });

    const first = await refreshSessionWithLock(failingRefresh, 'session-err');
    expect(first).toBe(false);

    const succeedingRefresh = vi.fn(async () => true);
    const second = await refreshSessionWithLock(succeedingRefresh, 'session-err');
    expect(second).toBe(true);
  });
});
