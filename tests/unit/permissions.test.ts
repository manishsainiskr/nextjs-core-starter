import { describe, expect, it } from 'vitest';
import {
  hasAllPermissions,
  hasAnyPermission,
  hasAnyRole,
  hasPermission,
  hasRole,
} from '@/lib/auth/permissions';
import type { AuthUser } from '@/lib/auth/types';

const sampleUser: AuthUser = {
  id: '1',
  email: 'user@example.com',
  name: 'User',
  roles: ['editor'],
  permissions: ['posts:read', 'posts:write'],
};

describe('Permission & Role Helpers', () => {
  it('evaluates roles accurately', () => {
    expect(hasRole(sampleUser, 'editor')).toBe(true);
    expect(hasRole(sampleUser, 'admin')).toBe(false);
    expect(hasAnyRole(sampleUser, ['admin', 'editor'])).toBe(true);
    expect(hasRole(null, 'editor')).toBe(false);
  });

  it('evaluates permissions accurately', () => {
    expect(hasPermission(sampleUser, 'posts:read')).toBe(true);
    expect(hasPermission(sampleUser, 'posts:delete')).toBe(false);
    expect(hasAnyPermission(sampleUser, ['posts:delete', 'posts:write'])).toBe(true);
    expect(hasAllPermissions(sampleUser, ['posts:read', 'posts:write'])).toBe(true);
    expect(hasAllPermissions(sampleUser, ['posts:read', 'posts:delete'])).toBe(false);
  });
});
