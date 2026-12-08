import { describe, expect, it } from 'vitest';
import { getTextDirection, isRtlLocale } from '@/i18n/config';
import { formatCurrency, formatNumber } from '@/i18n/format';

describe('Internationalization & Formatting', () => {
  it('detects LTR and RTL locales', () => {
    expect(isRtlLocale('en')).toBe(false);
    expect(isRtlLocale('hi')).toBe(false);
    expect(isRtlLocale('ar')).toBe(true);
    expect(getTextDirection('ar')).toBe('rtl');
    expect(getTextDirection('en')).toBe('ltr');
  });

  it('formats currency and numbers using Intl APIs', () => {
    expect(formatCurrency(1250, 'USD', 'en-US')).toContain('$1,250');
    expect(formatNumber(42000, 'en-US')).toBe('42,000');
  });
});
