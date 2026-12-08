import { AppApiError } from '@/lib/api/errors';
import type {
  AuthAdapter,
  AuthResult,
  AuthTokens,
  AuthUser,
  ForgotPasswordPayload,
  LoginCredentials,
  RegisterPayload,
  ResetPasswordPayload,
} from './types';

const MOCK_USER: AuthUser = {
  id: 'usr_mock_01',
  email: 'demo@example.com',
  name: 'Demo User',
  roles: ['user'],
  permissions: ['dashboard:read', 'profile:write'],
};

function encodeMockToken(prefix: string, email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: MOCK_USER.id, email, iat: Date.now() }),
  ).toString('base64url');
  return `${prefix}.${payload}.mock-signature`;
}

/**
 * Development & test authentication adapter.
 * Accepts any non-empty email/password (rejects password === "invalid" for negative tests).
 */
export const mockAuthAdapter: AuthAdapter = {
  async login(credentials: LoginCredentials): Promise<AuthResult> {
    if (!credentials.email || !credentials.password || credentials.password === 'invalid') {
      throw new AppApiError({
        status: 401,
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid email or password.',
      });
    }

    const user: AuthUser = {
      ...MOCK_USER,
      email: credentials.email,
      name: credentials.email.split('@')[0] || MOCK_USER.name,
    };

    return {
      user,
      tokens: {
        accessToken: encodeMockToken('mock-access', user.email),
        refreshToken: encodeMockToken('mock-refresh', user.email),
        expiresInSeconds: 900,
      },
    };
  },

  async register(payload: RegisterPayload): Promise<AuthResult> {
    const user: AuthUser = {
      ...MOCK_USER,
      id: `usr_mock_${Date.now()}`,
      email: payload.email,
      name: payload.name,
    };

    return {
      user,
      tokens: {
        accessToken: encodeMockToken('mock-access', user.email),
        refreshToken: encodeMockToken('mock-refresh', user.email),
        expiresInSeconds: 900,
      },
    };
  },

  async logout(): Promise<void> {
    return Promise.resolve();
  },

  async refresh(refreshToken: string): Promise<AuthTokens> {
    if (!refreshToken || !refreshToken.startsWith('mock-refresh.')) {
      throw new AppApiError({
        status: 401,
        code: 'INVALID_REFRESH_TOKEN',
        message: 'Refresh token is invalid or expired.',
      });
    }

    return {
      accessToken: encodeMockToken('mock-access', MOCK_USER.email),
      refreshToken: encodeMockToken('mock-refresh', MOCK_USER.email),
      expiresInSeconds: 900,
    };
  },

  async getCurrentUser(accessToken: string): Promise<AuthUser> {
    if (!accessToken || !accessToken.startsWith('mock-access.')) {
      throw new AppApiError({
        status: 401,
        code: 'UNAUTHORIZED',
        message: 'Access token is invalid or expired.',
      });
    }
    try {
      const encodedPayload = accessToken.split('.')[1];
      if (encodedPayload) {
        const decoded = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as {
          email?: string;
        };
        if (decoded.email) {
          return {
            ...MOCK_USER,
            email: decoded.email,
            name: decoded.email.split('@')[0] || MOCK_USER.name,
          };
        }
      }
    } catch {
      // Fallback to default mock user
    }
    return MOCK_USER;
  },

  async forgotPassword(_payload: ForgotPasswordPayload): Promise<void> {
    return Promise.resolve();
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<void> {
    if (!payload.token || payload.token === 'expired') {
      throw new AppApiError({
        status: 400,
        code: 'INVALID_RESET_TOKEN',
        message: 'Password reset token is invalid or expired.',
      });
    }
  },
};
