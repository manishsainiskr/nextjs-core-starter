import { describe, expect, it } from 'vitest';
import { featureFlags, isFeatureEnabled } from '@/config/features';

describe('Feature Flags', () => {
  it('exposes boolean flags and helper lookup', () => {
    expect(typeof featureFlags.auth).toBe('boolean');
    expect(typeof featureFlags.analytics).toBe('boolean');
    expect(isFeatureEnabled('darkMode')).toBe(featureFlags.darkMode);
  });
});
