'use client';

import * as React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input, type InputProps } from '@/components/ui/input';
import { FormField } from './FormField';

export interface PasswordInputProps extends Omit<InputProps, 'type'> {
  label?: string;
  description?: string;
  error?: string;
}

export const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ id, name, label, description, error, required, className, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);
    const generatedId = React.useId();
    const fieldId = id ?? name ?? generatedId;

    return (
      <FormField
        id={fieldId}
        label={label}
        description={description}
        error={error}
        required={required}
      >
        <div className="relative">
          <Input
            ref={ref}
            id={fieldId}
            name={name}
            type={visible ? 'text' : 'password'}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            className={className ? `pr-10 ${className}` : 'pr-10'}
            {...props}
          />
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={visible ? 'Hide password' : 'Show password'}
            className="text-muted-foreground hover:text-foreground absolute inset-y-0 right-0 flex items-center px-3"
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </FormField>
    );
  },
);
PasswordInput.displayName = 'PasswordInput';
