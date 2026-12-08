export interface AnalyticsEvent {
  name: string;
  properties?: Record<string, string | number | boolean | undefined>;
}

export interface AnalyticsProviderAdapter {
  trackPageView(path: string, title?: string): void;
  trackEvent(event: AnalyticsEvent): void;
}
