import { describe, expect, it } from 'vitest';
import { env } from '@/config/env';

describe('Public Environment Validation', () => {
  it('provides valid defaults for public configuration', () => {
    expect(env.NEXT_PUBLIC_APP_NAME).toBeTruthy();
    expect(env.NEXT_PUBLIC_API_TIMEOUT_MS).toBeGreaterThan(0);
    expect(['development', 'staging', 'production', 'test']).toContain(env.NEXT_PUBLIC_APP_ENV);
  });
});
