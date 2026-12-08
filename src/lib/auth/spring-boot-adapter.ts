import 'server-only';
import { apiConfig } from '@/config/api';
import { serverFetch } from '@/lib/api/server-client';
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

/**
 * Spring Boot JWT REST API authentication adapter.
 * Connects to endpoints defined in `apiConfig.endpoints.auth`.
 */
export const springBootAuthAdapter: AuthAdapter = {
  async login(credentials: LoginCredentials): Promise<AuthResult> {
    const response = await serverFetch<AuthResult>(apiConfig.endpoints.auth.login, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    return response.data;
  },

  async register(payload: RegisterPayload): Promise<AuthResult> {
    const response = await serverFetch<AuthResult>(apiConfig.endpoints.auth.register, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return response.data;
  },

  async logout(accessToken?: string, refreshToken?: string): Promise<void> {
    await serverFetch<void>(apiConfig.endpoints.auth.logout, {
      method: 'POST',
      accessToken,
      body: JSON.stringify({ refreshToken }),
    });
  },

  async refresh(refreshToken: string): Promise<AuthTokens> {
    const response = await serverFetch<AuthTokens>(apiConfig.endpoints.auth.refresh, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
    return response.data;
  },

  async getCurrentUser(accessToken: string): Promise<AuthUser> {
    const response = await serverFetch<AuthUser>(apiConfig.endpoints.auth.me, {
      method: 'GET',
      accessToken,
    });
    return response.data;
  },

  async forgotPassword(payload: ForgotPasswordPayload): Promise<void> {
    await serverFetch<void>(apiConfig.endpoints.auth.forgotPassword, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async resetPassword(payload: ResetPasswordPayload): Promise<void> {
    await serverFetch<void>(apiConfig.endpoints.auth.resetPassword, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
