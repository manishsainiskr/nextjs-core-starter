'use client';

import type { ReactNode } from 'react';
import { featureFlags } from '@/config/features';
import { usePermission } from '@/hooks/usePermission';

export interface PermissionGuardProps {
  requiredPermissions?: readonly string[];
  requiredRoles?: readonly string[];
  requireAll?: boolean;
  fallback?: ReactNode;
  children: ReactNode;
}

export function PermissionGuard({
  requiredPermissions = [],
  requiredRoles = [],
  requireAll = false,
  fallback = null,
  children,
}: PermissionGuardProps) {
  const { hasAnyRole, hasAnyPermission, hasAllPermissions, isLoading } = usePermission();

  if (!featureFlags.rbac) {
    return <>{children}</>;
  }

  if (isLoading) {
    return null;
  }

  const roleOk = requiredRoles.length === 0 || hasAnyRole(requiredRoles);
  const permOk =
    requiredPermissions.length === 0 ||
    (requireAll ? hasAllPermissions(requiredPermissions) : hasAnyPermission(requiredPermissions));

  if (!roleOk || !permOk) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
