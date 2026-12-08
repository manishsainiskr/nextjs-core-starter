export const routes = {
  public: {
    home: '/',
    showcase: '/showcase',
    privacy: '/privacy',
    terms: '/terms',
    maintenance: '/maintenance',
  },
  auth: {
    login: '/login',
    register: '/register',
    forgotPassword: '/forgot-password',
    resetPassword: '/reset-password',
  },
  protected: {
    dashboard: '/dashboard',
    profile: '/dashboard/profile',
    settings: '/dashboard/settings',
  },
  api: {
    health: '/api/health',
    auth: {
      login: '/api/auth/login',
      register: '/api/auth/register',
      logout: '/api/auth/logout',
      refresh: '/api/auth/refresh',
      session: '/api/auth/session',
      forgotPassword: '/api/auth/forgot-password',
      resetPassword: '/api/auth/reset-password',
    },
  },
} as const;

export const guestOnlyRoutes: readonly string[] = [
  routes.auth.login,
  routes.auth.register,
  routes.auth.forgotPassword,
  routes.auth.resetPassword,
];

export const protectedRoutePrefixes: readonly string[] = [routes.protected.dashboard];
