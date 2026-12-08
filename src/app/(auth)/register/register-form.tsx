'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { FormError, PasswordInput, SubmitButton, TextInput } from '@/components/forms';
import { routes } from '@/config/routes';
import { useAuth } from '@/hooks/useAuth';
import { AppApiError } from '@/lib/api/errors';

const registerFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

type RegisterFormValues = z.infer<typeof registerFormSchema>;

export function RegisterForm() {
  const router = useRouter();
  const { register: registerUser, isRegistering } = useAuth();
  const [serverError, setServerError] = useState<string | undefined>();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { name: '', email: '', password: '' },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setServerError(undefined);
    try {
      await registerUser(values);
      router.replace(routes.protected.dashboard as Route);
      router.refresh();
    } catch (error) {
      setServerError(
        error instanceof AppApiError ? error.message : 'Unable to register. Please try again.',
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <FormError message={serverError} />
      <TextInput
        label="Full Name"
        autoComplete="name"
        placeholder="Jane Doe"
        error={errors.name?.message}
        required
        {...register('name')}
      />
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
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        required
        {...register('password')}
      />
      <SubmitButton className="w-full" isLoading={isRegistering} loadingText="Creating account...">
        Create account
      </SubmitButton>
    </form>
  );
}
