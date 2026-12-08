'use client';

import type { ReactNode } from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { featureFlags, themeConfig } from '@/config';

export function ThemeProvider({ children }: { children: ReactNode }) {
  if (!featureFlags.darkMode) {
    return <>{children}</>;
  }

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={themeConfig.defaultTheme}
      enableSystem={themeConfig.enableSystem}
      storageKey={themeConfig.storageKey}
      disableTransitionOnChange={themeConfig.disableTransitionOnChange}
    >
      {children}
    </NextThemesProvider>
  );
}
