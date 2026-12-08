import { env } from './env';

function toBoolean(value: string): boolean {
  return value.toLowerCase() === 'true' || value === '1';
}

export const featureFlags = {
  auth: toBoolean(env.NEXT_PUBLIC_FEATURE_AUTH),
  registration: toBoolean(env.NEXT_PUBLIC_FEATURE_REGISTRATION),
  forgotPassword: toBoolean(env.NEXT_PUBLIC_FEATURE_FORGOT_PASSWORD),
  socialLogin: toBoolean(env.NEXT_PUBLIC_FEATURE_SOCIAL_LOGIN),
  twoFactor: toBoolean(env.NEXT_PUBLIC_FEATURE_TWO_FACTOR),
  rbac: toBoolean(env.NEXT_PUBLIC_FEATURE_RBAC),
  darkMode: toBoolean(env.NEXT_PUBLIC_FEATURE_DARK_MODE),
  i18n: toBoolean(env.NEXT_PUBLIC_FEATURE_I18N),
  analytics: toBoolean(env.NEXT_PUBLIC_FEATURE_ANALYTICS),
  cookieConsent: toBoolean(env.NEXT_PUBLIC_FEATURE_COOKIE_CONSENT),
  maintenanceMode: toBoolean(env.NEXT_PUBLIC_FEATURE_MAINTENANCE_MODE),
  errorMonitoring: toBoolean(env.NEXT_PUBLIC_FEATURE_ERROR_MONITORING),
  pwa: toBoolean(env.NEXT_PUBLIC_FEATURE_PWA),
  notifications: toBoolean(env.NEXT_PUBLIC_FEATURE_NOTIFICATIONS),
  animations: toBoolean(env.NEXT_PUBLIC_FEATURE_ANIMATIONS),
} as const;

export type FeatureFlagKey = keyof typeof featureFlags;

export function isFeatureEnabled(flag: FeatureFlagKey): boolean {
  return featureFlags[flag];
}
