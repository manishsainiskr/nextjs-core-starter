'use client';

import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { routes } from '@/config/routes';
import { useAuth } from '@/hooks/useAuth';

export function LogoutButton() {
  const router = useRouter();
  const { logout, isLoggingOut } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace(routes.auth.login as Route);
    router.refresh();
  };

  return (
    <Button variant="outline" size="sm" onClick={handleLogout} disabled={isLoggingOut}>
      <LogOut className="h-4 w-4" aria-hidden="true" />
      <span>{isLoggingOut ? 'Signing out...' : 'Sign out'}</span>
    </Button>
  );
}
