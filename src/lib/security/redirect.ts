import { routes } from '@/config/routes';

/**
 * Validates that a redirect target is a safe relative path or belongs to an explicitly allowed origin.
 * Blocks protocol-relative URLs (//evil.com), javascript: URLs, and unapproved external hosts.
 */
export function isSafeRedirectUrl(
  target: string | null | undefined,
  allowedOrigins: readonly string[] = [],
): boolean {
  if (!target || typeof target !== 'string') {
    return false;
  }

  const trimmed = target.trim();
  if (!trimmed) {
    return false;
  }

  // Allow relative paths starting with a single slash (not // or /\)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//') && !trimmed.startsWith('/\\')) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    return allowedOrigins.includes(parsed.origin);
  } catch {
    return false;
  }
}

export function sanitizeRedirectPath(
  target: string | null | undefined,
  fallback: string = routes.protected.dashboard,
  allowedOrigins: readonly string[] = [],
): string {
  return isSafeRedirectUrl(target, allowedOrigins) ? target!.trim() : fallback;
}
