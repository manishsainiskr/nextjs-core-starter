import { routes } from './routes';

export const authConfig = {
  loginPath: routes.auth.login,
  afterLoginPath: routes.protected.dashboard,
  afterLogoutPath: routes.auth.login,
  defaultRedirectParam: 'redirect',
  sessionQueryKey: ['auth', 'session'] as const,
  tokenRefreshBufferSeconds: 60,
} as const;
