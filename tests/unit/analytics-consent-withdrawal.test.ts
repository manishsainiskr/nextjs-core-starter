import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resetConsentPreferences, saveConsentPreferences } from '@/lib/analytics/consent';

describe('Analytics Consent Withdrawal', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.gtag = vi.fn();
    window.dataLayer = [];
    vi.stubEnv('NEXT_PUBLIC_FEATURE_ANALYTICS', 'true');
    vi.stubEnv('NEXT_PUBLIC_FEATURE_COOKIE_CONSENT', 'true');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('stops tracking immediately after consent is withdrawn', async () => {
    const { trackEvent, trackPageView } = await import('@/lib/analytics');

    // Before consent: blocked
    trackEvent({ name: 'pre_consent_event' });
    expect(window.gtag).not.toHaveBeenCalled();

    // Grant consent: allowed
    saveConsentPreferences({ analytics: true, marketing: false });
    trackPageView('/home', 'Home');
    expect(window.gtag).toHaveBeenCalledTimes(1);
    expect(window.dataLayer).toHaveLength(1);

    // Withdraw consent: subsequent tracking stopped
    resetConsentPreferences();
    trackEvent({ name: 'post_withdrawal_event' });
    expect(window.gtag).toHaveBeenCalledTimes(1);
    expect(window.dataLayer).toHaveLength(1);
  });
});
