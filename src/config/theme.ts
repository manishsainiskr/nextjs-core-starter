export type ThemeMode = 'light' | 'dark' | 'system';

export const themeConfig = {
  defaultTheme: 'system' as ThemeMode,
  storageKey: 'starter-theme',
  enableSystem: true,
  disableTransitionOnChange: true,
  colors: {
    light: {
      primary: '#0f172a',
      secondary: '#f1f5f9',
      accent: '#2563eb',
      background: '#ffffff',
      foreground: '#0f172a',
    },
    dark: {
      primary: '#f8fafc',
      secondary: '#1e293b',
      accent: '#3b82f6',
      background: '#09090b',
      foreground: '#f8fafc',
    },
  },
  font: {
    sansVariable: '--font-sans',
    monoVariable: '--font-mono',
  },
} as const;
