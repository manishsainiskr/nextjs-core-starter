'use client';

import {
  hasAllPermissions,
  hasAnyPermission,
  hasAnyRole,
  hasPermission,
  hasRole,
} from '@/lib/auth/permissions';
import { useAuth } from './useAuth';

export function usePermission() {
  const { user, isAuthenticated, isLoading } = useAuth();

  return {
    isAuthenticated,
    isLoading,
    hasRole: (role: string) => hasRole(user, role),
    hasAnyRole: (roles: readonly string[]) => hasAnyRole(user, roles),
    hasPermission: (permission: string) => hasPermission(user, permission),
    hasAnyPermission: (permissions: readonly string[]) => hasAnyPermission(user, permissions),
    hasAllPermissions: (permissions: readonly string[]) => hasAllPermissions(user, permissions),
  };
}
