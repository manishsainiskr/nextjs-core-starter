'use client';

import { Suspense, type ReactNode } from 'react';
import { Toaster } from 'sonner';
import { AnalyticsScripts } from '@/components/analytics/AnalyticsScripts';
import { CookieConsent } from '@/components/common/CookieConsent';
import { featureFlags } from '@/config';
import { QueryProvider } from './query-provider';
import { ThemeProvider } from './theme-provider';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <QueryProvider>
        {children}
        {featureFlags.notifications ? <Toaster richColors position="top-right" /> : null}
        {featureFlags.cookieConsent ? <CookieConsent /> : null}
        {featureFlags.analytics ? (
          <Suspense fallback={null}>
            <AnalyticsScripts />
          </Suspense>
        ) : null}
      </QueryProvider>
    </ThemeProvider>
  );
}
