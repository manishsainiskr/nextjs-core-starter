import { describe, expect, it } from 'vitest';
import { mockAuthAdapter } from '@/lib/auth/mock-adapter';

describe('Mock Auth Adapter Flow', () => {
  it('supports login, getCurrentUser, refresh, and rejects invalid credentials', async () => {
    await expect(
      mockAuthAdapter.login({ email: 'user@example.com', password: 'invalid' }),
    ).rejects.toThrow('Invalid email or password.');

    const authResult = await mockAuthAdapter.login({
      email: 'architect@example.com',
      password: 'secure-password',
    });

    expect(authResult.user.email).toBe('architect@example.com');
    expect(authResult.tokens.accessToken).toContain('mock-access.');
    expect(authResult.tokens.refreshToken).toContain('mock-refresh.');

    const currentUser = await mockAuthAdapter.getCurrentUser(authResult.tokens.accessToken);
    expect(currentUser.id).toBe('usr_mock_01');

    const refreshed = await mockAuthAdapter.refresh(authResult.tokens.refreshToken);
    expect(refreshed.accessToken).toContain('mock-access.');
  });
});
