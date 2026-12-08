import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { featureFlags } from '@/config/features';
import { routes } from '@/config/routes';
import { RegisterForm } from './register-form';

export const metadata: Metadata = {
  title: 'Create Account',
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  if (!featureFlags.auth || !featureFlags.registration) {
    notFound();
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="border-border bg-card w-full max-w-md space-y-6 rounded-lg border p-6 shadow-sm">
        <div className="space-y-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">Create an account</h1>
          <p className="text-muted-foreground text-sm">
            Register to get started with the application.
          </p>
        </div>
        <RegisterForm />
        <div className="text-center text-sm">
          Already have an account?{' '}
          <Link href={routes.auth.login} className="text-primary hover:underline">
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
