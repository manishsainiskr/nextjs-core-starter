'use client';

import { featureFlags } from '@/config/features';
import { resetConsentPreferences } from '@/lib/analytics/consent';

export function CookieSettingsButton() {
  if (!featureFlags.cookieConsent) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => resetConsentPreferences()}
      className="text-muted-foreground hover:text-foreground text-xs underline-offset-4 hover:underline"
    >
      Cookie settings
    </button>
  );
}
