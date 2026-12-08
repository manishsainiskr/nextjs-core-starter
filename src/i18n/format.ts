import { appConfig } from '@/config/app';

export function formatDate(
  date: Date | string | number,
  locale: string = appConfig.locale,
  timeZone: string = appConfig.timezone,
  options?: Intl.DateTimeFormatOptions,
): string {
  const value = date instanceof Date ? date : new Date(date);
  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeZone,
    ...options,
  }).format(value);
}

export function formatNumber(
  value: number,
  locale: string = appConfig.locale,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(locale, options).format(value);
}

export function formatCurrency(
  amount: number,
  currency: string = appConfig.currency,
  locale: string = appConfig.locale,
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}
