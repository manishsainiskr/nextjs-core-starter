export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  roles: string[];
  permissions: string[];
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresInSeconds?: number;
}

export interface AuthResult {
  user: AuthUser;
  tokens: AuthTokens;
}

export interface AuthSession {
  authenticated: boolean;
  user: AuthUser | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

/**
 * Pluggable authentication adapter interface.
 * Swap between MockAuthAdapter (dev/tests) and SpringBootAuthAdapter (production REST API)
 * without changing UI or BFF route handlers.
 */
export interface AuthAdapter {
  login(credentials: LoginCredentials): Promise<AuthResult>;
  register(payload: RegisterPayload): Promise<AuthResult>;
  logout(accessToken?: string, refreshToken?: string): Promise<void>;
  refresh(refreshToken: string): Promise<AuthTokens>;
  getCurrentUser(accessToken: string): Promise<AuthUser>;
  forgotPassword(payload: ForgotPasswordPayload): Promise<void>;
  resetPassword(payload: ResetPasswordPayload): Promise<void>;
}
