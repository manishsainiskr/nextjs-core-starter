import type { AuthUser } from './types';

export function hasRole(user: AuthUser | null | undefined, role: string): boolean {
  if (!user) {
    return false;
  }
  return user.roles.includes(role);
}

export function hasAnyRole(user: AuthUser | null | undefined, roles: readonly string[]): boolean {
  if (!user || roles.length === 0) {
    return false;
  }
  return roles.some((role) => user.roles.includes(role));
}

export function hasPermission(user: AuthUser | null | undefined, permission: string): boolean {
  if (!user) {
    return false;
  }
  return user.permissions.includes(permission) || user.permissions.includes('*');
}

export function hasAnyPermission(
  user: AuthUser | null | undefined,
  permissions: readonly string[],
): boolean {
  if (!user || permissions.length === 0) {
    return false;
  }
  return permissions.some((permission) => hasPermission(user, permission));
}

export function hasAllPermissions(
  user: AuthUser | null | undefined,
  permissions: readonly string[],
): boolean {
  if (!user) {
    return false;
  }
  if (permissions.length === 0) {
    return true;
  }
  return permissions.every((permission) => hasPermission(user, permission));
}
