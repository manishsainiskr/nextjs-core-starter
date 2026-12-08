import { afterEach, describe, expect, it, vi } from 'vitest';

describe('Auth Production Guard (Fail-Closed)', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it('throws if mock adapter is configured in production', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('AUTH_ADAPTER', 'mock');

    const { getAuthAdapter } = await import('@/lib/auth');
    expect(() => getAuthAdapter()).toThrow(/cannot be enabled in production/);
  });

  it('throws if AUTH_ADAPTER is omitted in production (fail-closed)', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    delete process.env.AUTH_ADAPTER;

    const { getAuthAdapter } = await import('@/lib/auth');
    expect(() => getAuthAdapter()).toThrow(/cannot be enabled in production/);
  });

  it('throws if AUTH_ADAPTER has an invalid value', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('AUTH_ADAPTER', 'invalid-adapter');

    const { getAuthAdapter } = await import('@/lib/auth');
    expect(() => getAuthAdapter()).toThrow(/Invalid server environment configuration/);
  });

  it('returns spring-boot adapter when AUTH_ADAPTER=spring-boot in production', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('AUTH_ADAPTER', 'spring-boot');

    const { getAuthAdapter } = await import('@/lib/auth');
    const adapter = getAuthAdapter();
    expect(adapter).toBeDefined();
    expect(typeof adapter.login).toBe('function');
  });
});
