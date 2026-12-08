import { describe, expect, it } from 'vitest';
import { isSafeRedirectUrl, sanitizeRedirectPath } from '@/lib/security/redirect';

describe('Open Redirect Protection', () => {
  it('allows safe relative paths', () => {
    expect(isSafeRedirectUrl('/dashboard')).toBe(true);
    expect(isSafeRedirectUrl('/dashboard/settings?tab=security')).toBe(true);
  });

  it('blocks protocol-relative and external unapproved URLs', () => {
    expect(isSafeRedirectUrl('//evil.com')).toBe(false);
    expect(isSafeRedirectUrl('/\\evil.com')).toBe(false);
    expect(isSafeRedirectUrl('https://evil.com/phish')).toBe(false);
    expect(isSafeRedirectUrl('javascript:alert(1)')).toBe(false);
  });

  it('allows explicitly whitelisted origins and falls back for unsafe inputs', () => {
    expect(isSafeRedirectUrl('https://app.example.com/home', ['https://app.example.com'])).toBe(
      true,
    );
    expect(sanitizeRedirectPath('https://evil.com', '/dashboard')).toBe('/dashboard');
  });
});
