import { NextResponse, type NextRequest } from 'next/server';
import { apiConfig } from '@/config/api';
import { authConfig } from '@/config/auth';
import { featureFlags } from '@/config/features';
import { guestOnlyRoutes, protectedRoutePrefixes, routes } from '@/config/routes';
import { sanitizeRedirectPath } from '@/lib/security/redirect';

const AUTH_COOKIE_NAME = process.env.AUTH_COOKIE_NAME ?? 'starter_access_token';

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const correlationId = request.headers.get(apiConfig.headers.correlationId) ?? crypto.randomUUID();

  if (
    featureFlags.maintenanceMode &&
    pathname !== routes.public.maintenance &&
    pathname !== routes.api.health
  ) {
    const maintenanceUrl = new URL(routes.public.maintenance, request.url);
    return NextResponse.redirect(maintenanceUrl);
  }

  if (featureFlags.auth) {
    const hasSessionCookie = Boolean(request.cookies.get(AUTH_COOKIE_NAME)?.value);

    const isProtected = protectedRoutePrefixes.some((prefix) => pathname.startsWith(prefix));
    if (isProtected && !hasSessionCookie) {
      const loginUrl = new URL(routes.auth.login, request.url);
      const safeTarget = sanitizeRedirectPath(`${pathname}${search}`, routes.protected.dashboard);
      loginUrl.searchParams.set(authConfig.defaultRedirectParam, safeTarget);
      return NextResponse.redirect(loginUrl);
    }

    const isGuestOnly = guestOnlyRoutes.some((route) => pathname.startsWith(route));
    if (isGuestOnly && hasSessionCookie) {
      const dashboardUrl = new URL(routes.protected.dashboard, request.url);
      return NextResponse.redirect(dashboardUrl);
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(apiConfig.headers.correlationId, correlationId);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set(apiConfig.headers.correlationId, correlationId);

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icons/|images/|fonts/).*)'],
};
