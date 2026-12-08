'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { routes } from '@/config/routes';
import { apiRequest } from '@/lib/api/client';
import type { AuthSession, AuthUser, LoginCredentials, RegisterPayload } from '@/lib/auth/types';
import { queryKeys } from '@/lib/query/keys';

export function useAuth() {
  const queryClient = useQueryClient();

  const sessionQuery = useQuery({
    queryKey: queryKeys.auth.session(),
    queryFn: async () => {
      const response = await apiRequest<AuthSession>({
        url: routes.api.auth.session,
        method: 'GET',
      });
      return response.data;
    },
    staleTime: 60 * 1000,
  });

  const loginMutation = useMutation({
    mutationFn: async (credentials: LoginCredentials) => {
      const response = await apiRequest<{ user: AuthUser }>({
        url: routes.api.auth.login,
        method: 'POST',
        data: credentials,
      });
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData<AuthSession>(queryKeys.auth.session(), {
        authenticated: true,
        user: data.user,
      });
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const response = await apiRequest<{ user: AuthUser }>({
        url: routes.api.auth.register,
        method: 'POST',
        data: payload,
      });
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.setQueryData<AuthSession>(queryKeys.auth.session(), {
        authenticated: true,
        user: data.user,
      });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest<null>({
        url: routes.api.auth.logout,
        method: 'POST',
      });
    },
    onSuccess: () => {
      queryClient.setQueryData<AuthSession>(queryKeys.auth.session(), {
        authenticated: false,
        user: null,
      });
      queryClient.removeQueries({ predicate: (q) => q.queryKey[0] !== 'auth' });
    },
  });

  return {
    user: sessionQuery.data?.user ?? null,
    isAuthenticated: Boolean(sessionQuery.data?.authenticated),
    isLoading: sessionQuery.isLoading,
    refetchSession: sessionQuery.refetch,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,
  };
}
