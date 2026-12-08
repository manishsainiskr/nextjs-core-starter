'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Route } from 'next';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FormError, PasswordInput, SubmitButton, TextInput } from '@/components/forms';
import { authConfig } from '@/config/auth';
import { routes } from '@/config/routes';
import { useAuth } from '@/hooks/useAuth';
import { AppApiError } from '@/lib/api/errors';
import { sanitizeRedirectPath } from '@/lib/security/redirect';

const loginFormSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Password is required.'),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isLoggingIn } = useAuth();
  const [serverError, setServerError] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(undefined);
    try {
      await login(values);
      const target = sanitizeRedirectPath(
        searchParams.get(authConfig.defaultRedirectParam),
        routes.protected.dashboard,
      );
      router.replace(target as Route);
      router.refresh();
    } catch (error) {
      setServerError(
        error instanceof AppApiError ? error.message : 'Unable to sign in. Please try again.',
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <FormError message={serverError} />
      <TextInput
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        required
        {...register('email')}
      />
      <PasswordInput
        label="Password"
        autoComplete="current-password"
        placeholder="Enter your password"
        error={errors.password?.message}
        required
        {...register('password')}
      />
      <SubmitButton className="w-full" isLoading={isLoggingIn} loadingText="Signing in...">
        Sign in
      </SubmitButton>
    </form>
  );
}
