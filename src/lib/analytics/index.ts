import { featureFlags } from '@/config/features';
import { getConsentPreferences } from './consent';
import type { AnalyticsEvent, AnalyticsProviderAdapter } from './types';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

function canTrackAnalytics(): boolean {
  if (!featureFlags.analytics) {
    return false;
  }
  if (featureFlags.cookieConsent) {
    const consent = getConsentPreferences();
    return Boolean(consent?.analytics);
  }
  return true;
}

const defaultAdapter: AnalyticsProviderAdapter = {
  trackPageView(path, title) {
    if (typeof window === 'undefined' || !canTrackAnalytics()) return;
    window.gtag?.('event', 'page_view', { page_path: path, page_title: title });
    window.dataLayer?.push({ event: 'page_view', page_path: path, page_title: title });
  },

  trackEvent(event) {
    if (typeof window === 'undefined' || !canTrackAnalytics()) return;
    window.gtag?.('event', event.name, event.properties);
    window.dataLayer?.push({ event: event.name, ...event.properties });
  },
};

export function trackPageView(path: string, title?: string): void {
  defaultAdapter.trackPageView(path, title);
}

export function trackEvent(event: AnalyticsEvent): void {
  defaultAdapter.trackEvent(event);
}

export function trackButtonClick(buttonName: string, location?: string): void {
  trackEvent({
    name: 'button_click',
    properties: { button_name: buttonName, location },
  });
}

export function trackFormSubmission(formName: string, success: boolean): void {
  trackEvent({
    name: 'form_submission',
    properties: { form_name: formName, success },
  });
}
