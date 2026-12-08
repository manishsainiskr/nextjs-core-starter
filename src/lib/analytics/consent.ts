export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

const CONSENT_STORAGE_KEY = 'starter_cookie_consent';

type ConsentListener = (prefs: ConsentPreferences | null) => void;
const listeners = new Set<ConsentListener>();

export function getConsentPreferences(): ConsentPreferences | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ConsentPreferences;
  } catch {
    return null;
  }
}

export function saveConsentPreferences(
  prefs: Omit<ConsentPreferences, 'essential' | 'updatedAt'>,
): ConsentPreferences {
  const full: ConsentPreferences = {
    essential: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(full));
    } catch {
      // Ignore quota errors
    }
  }
  listeners.forEach((listener) => listener(full));
  return full;
}

export function subscribeConsent(listener: ConsentListener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function resetConsentPreferences(): void {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  }
  listeners.forEach((listener) => listener(null));
}
