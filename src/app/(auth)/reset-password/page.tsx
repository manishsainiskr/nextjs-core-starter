import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { featureFlags } from '@/config/features';
import { routes } from '@/config/routes';
import { ResetPasswordForm } from './reset-password-form';

export const metadata: Metadata = {
  title: 'Reset Password',
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  if (!featureFlags.auth || !featureFlags.forgotPassword) {
    notFound();
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="border-border bg-card w-full max-w-md space-y-6 rounded-lg border p-6 shadow-sm">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Reset password</h1>
          <p className="text-muted-foreground text-sm">Choose a new password for your account.</p>
        </div>
        <Suspense fallback={<div className="bg-muted h-28 animate-pulse rounded-md" />}>
          <ResetPasswordForm />
        </Suspense>
        <div className="text-center text-sm">
          <Link href={routes.auth.login} className="text-primary hover:underline">
            Back to sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
