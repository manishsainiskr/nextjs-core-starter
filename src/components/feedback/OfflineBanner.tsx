'use client';

import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';

export function OfflineBanner() {
  const { isOnline } = useNetworkStatus();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="assertive"
      className="bg-warning text-warning-foreground flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium"
    >
      <WifiOff className="h-4 w-4" aria-hidden="true" />
      <span>You are currently offline. Some features may be unavailable.</span>
    </div>
  );
}
