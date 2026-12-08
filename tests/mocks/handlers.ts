import { http, HttpResponse } from 'msw';
import { routes } from '@/config/routes';

export const handlers = [
  http.get(routes.api.health, () => {
    return HttpResponse.json({ status: 'ok' });
  }),

  http.get(routes.api.auth.session, () => {
    return HttpResponse.json({
      success: true,
      data: {
        authenticated: true,
        user: {
          id: 'usr_msw_01',
          email: 'msw@example.com',
          name: 'MSW User',
          roles: ['user'],
          permissions: ['dashboard:read'],
        },
      },
    });
  }),

  http.post(routes.api.auth.refresh, () => {
    return HttpResponse.json({ success: true, data: { refreshed: true } });
  }),
];
