'use client';

import { Languages } from 'lucide-react';
import { appConfig, featureFlags } from '@/config';

export interface LanguageSwitcherProps {
  currentLocale?: string;
  onLocaleChange?: (locale: string) => void;
}

export function LanguageSwitcher({
  currentLocale = appConfig.locale,
  onLocaleChange,
}: LanguageSwitcherProps) {
  if (!featureFlags.i18n) {
    return null;
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <Languages className="text-muted-foreground h-4 w-4" aria-hidden="true" />
      <select
        aria-label="Select language"
        value={currentLocale}
        onChange={(e) => onLocaleChange?.(e.target.value)}
        className="border-input bg-background text-foreground focus-visible:outline-ring h-9 rounded-md border px-2 text-xs font-medium focus-visible:outline-2"
      >
        {appConfig.supportedLocales.map((locale) => (
          <option key={locale} value={locale}>
            {locale.toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}
