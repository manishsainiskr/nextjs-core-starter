'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { featureFlags } from '@/config/features';
import {
  getConsentPreferences,
  saveConsentPreferences,
  subscribeConsent,
} from '@/lib/analytics/consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!featureFlags.cookieConsent) {
      return;
    }
    const existing = getConsentPreferences();
    if (!existing) {
      queueMicrotask(() => setVisible(true));
    }

    return subscribeConsent((prefs) => {
      if (prefs === null) {
        setVisible(true);
      }
    });
  }, []);

  if (!featureFlags.cookieConsent || !visible) {
    return null;
  }

  const handleAcceptAll = () => {
    saveConsentPreferences({ analytics: true, marketing: true });
    setVisible(false);
  };

  const handleEssentialOnly = () => {
    saveConsentPreferences({ analytics: false, marketing: false });
    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie consent"
      className="border-border bg-card text-card-foreground fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-2xl rounded-lg border p-4 shadow-lg"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold">Cookie Preferences</p>
          <p className="text-muted-foreground text-xs">
            We use essential cookies for core functionality and optional analytics cookies with your
            consent.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleEssentialOnly}>
            Essential only
          </Button>
          <Button size="sm" onClick={handleAcceptAll}>
            Accept all
          </Button>
        </div>
      </div>
    </aside>
  );
}
