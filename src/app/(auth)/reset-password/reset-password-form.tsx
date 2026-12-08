'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Route } from 'next';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FormError, PasswordInput, SubmitButton } from '@/components/forms';
import { routes } from '@/config/routes';
import { apiRequest } from '@/lib/api/client';
import { AppApiError } from '@/lib/api/errors';

const resetSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type ResetValues = z.infer<typeof resetSchema>;

export function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [serverError, setServerError] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetValues>({
    resolver: zodResolver(resetSchema),
    defaultValues: { password: '' },
  });

  const onSubmit = async (values: ResetValues) => {
    setServerError(undefined);
    const token = searchParams.get('token') ?? '';
    try {
      await apiRequest({
        url: routes.api.auth.resetPassword,
        method: 'POST',
        data: { token, password: values.password },
      });
      router.replace(routes.auth.login as Route);
    } catch (error) {
      setServerError(error instanceof AppApiError ? error.message : 'Unable to reset password.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <FormError message={serverError} />
      <PasswordInput
        label="New Password"
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        required
        {...register('password')}
      />
      <SubmitButton className="w-full" isLoading={isSubmitting} loadingText="Resetting...">
        Reset password
      </SubmitButton>
    </form>
  );
}
