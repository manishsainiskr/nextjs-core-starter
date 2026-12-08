import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { featureFlags } from '@/config/features';
import { routes } from '@/config/routes';
import { LoginForm } from './login-form';

export const metadata: Metadata = {
  title: 'Sign In',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  if (!featureFlags.auth) {
    notFound();
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="border-border bg-card w-full max-w-md space-y-6 rounded-lg border p-6 shadow-sm">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
          <p className="text-muted-foreground text-sm">
            Enter your credentials to access your account.
          </p>
        </div>

        <Suspense fallback={<div className="bg-muted h-44 animate-pulse rounded-md" />}>
          <LoginForm />
        </Suspense>

        <div className="flex justify-between text-sm">
          {featureFlags.forgotPassword ? (
            <Link href={routes.auth.forgotPassword} className="text-primary hover:underline">
              Forgot password?
            </Link>
          ) : (
            <span />
          )}
          {featureFlags.registration ? (
            <Link href={routes.auth.register} className="text-primary hover:underline">
              Create account
            </Link>
          ) : null}
        </div>
      </div>
    </main>
  );
}
