import { appConfig } from '@/config/app';

export const i18nConfig = {
  locales: appConfig.supportedLocales,
  defaultLocale: appConfig.locale,
  rtlLocales: ['ar', 'he', 'ur', 'fa'] as readonly string[],
} as const;

export function isRtlLocale(locale: string): boolean {
  return i18nConfig.rtlLocales.includes(locale);
}

export function getTextDirection(locale: string): 'ltr' | 'rtl' {
  return isRtlLocale(locale) ? 'rtl' : 'ltr';
}
