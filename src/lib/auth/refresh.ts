/**
 * Per-session single-flight concurrent token refresh coordinator.
 * Isolates in-flight refresh promises by sessionKey so concurrent refreshes
 * for different users/sessions never coalesce or leak across sessions.
 */
const inflightRefreshes = new Map<string, Promise<boolean>>();

export async function refreshSessionWithLock(
  refreshFn: () => Promise<boolean>,
  sessionKey = 'default-browser-session',
): Promise<boolean> {
  const existing = inflightRefreshes.get(sessionKey);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    try {
      return await refreshFn();
    } catch {
      return false;
    } finally {
      inflightRefreshes.delete(sessionKey);
    }
  })();

  inflightRefreshes.set(sessionKey, promise);
  return promise;
}

export function resetRefreshLockForTests(): void {
  inflightRefreshes.clear();
}
