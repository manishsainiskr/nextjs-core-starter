'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { routes } from '@/config/routes';
import { useAuth } from '@/hooks/useAuth';
import { PageLoader } from '@/components/feedback/PageLoader';

export interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
  redirectTo?: string;
}

/**
 * Client-side UX guard. Backend & Server Components enforce actual authorization.
 */
export function AuthGuard({
  children,
  fallback = <PageLoader label="Checking session..." />,
  redirectTo = routes.auth.login,
}: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(redirectTo as Route);
    }
  }, [isAuthenticated, isLoading, redirectTo, router]);

  if (isLoading || !isAuthenticated) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
