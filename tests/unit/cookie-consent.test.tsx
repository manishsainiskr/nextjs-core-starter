import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { CookieConsent } from '@/components/common/CookieConsent';
import { getConsentPreferences, resetConsentPreferences } from '@/lib/analytics/consent';

describe('CookieConsent & Consent Withdrawal', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('saves consent preferences and allows withdrawal via resetConsentPreferences', async () => {
    render(<CookieConsent />);

    await waitFor(() => {
      expect(screen.getByText('Cookie Preferences')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: 'Accept all' }));
    expect(getConsentPreferences()?.analytics).toBe(true);
    expect(screen.queryByText('Cookie Preferences')).not.toBeInTheDocument();

    act(() => {
      resetConsentPreferences();
    });
    expect(getConsentPreferences()).toBeNull();
    await waitFor(() => {
      expect(screen.getByText('Cookie Preferences')).toBeInTheDocument();
    });
  });
});
