import 'server-only';
import { getServerEnv } from '@/config/env.server';
import { env } from '@/config/env';
import { mockAuthAdapter } from './mock-adapter';
import { springBootAuthAdapter } from './spring-boot-adapter';
import type { AuthAdapter } from './types';

export function getAuthAdapter(): AuthAdapter {
  const { AUTH_ADAPTER, NODE_ENV } = getServerEnv();
  const isProd = NODE_ENV === 'production' || env.NEXT_PUBLIC_APP_ENV === 'production';

  if (isProd && AUTH_ADAPTER !== 'spring-boot') {
    throw new Error(
      'Mock or unconfigured authentication adapter cannot be enabled in production. Set AUTH_ADAPTER=spring-boot.',
    );
  }

  return AUTH_ADAPTER === 'spring-boot' ? springBootAuthAdapter : mockAuthAdapter;
}
