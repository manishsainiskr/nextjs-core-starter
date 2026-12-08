'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FormError, SubmitButton, TextInput } from '@/components/forms';
import { routes } from '@/config/routes';
import { apiRequest } from '@/lib/api/client';
import { AppApiError } from '@/lib/api/errors';

const forgotSchema = z.object({
  email: z.string().email('Please enter a valid email address.'),
});

type ForgotValues = z.infer<typeof forgotSchema>;

export function ForgotPasswordForm() {
  const [serverError, setServerError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = async (values: ForgotValues) => {
    setServerError(undefined);
    try {
      await apiRequest({
        url: routes.api.auth.forgotPassword,
        method: 'POST',
        data: values,
      });
      setSubmitted(true);
    } catch (error) {
      setServerError(error instanceof AppApiError ? error.message : 'Unable to process request.');
    }
  };

  if (submitted) {
    return (
      <p role="status" className="bg-secondary rounded-md p-4 text-center text-sm">
        If an account exists for that email, a password reset link has been sent.
      </p>
    );
  }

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
      <SubmitButton className="w-full" isLoading={isSubmitting} loadingText="Sending link...">
        Send reset link
      </SubmitButton>
    </form>
  );
}
