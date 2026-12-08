import * as React from 'react';
import { Input, type InputProps } from '@/components/ui/input';
import { FormField } from './FormField';

export interface TextInputProps extends InputProps {
  label?: string;
  description?: string;
  error?: string;
}

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ id, name, label, description, error, required, className, ...props }, ref) => {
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
        <Input
          ref={ref}
          id={fieldId}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${fieldId}-error` : description ? `${fieldId}-description` : undefined
          }
          className={className}
          {...props}
        />
      </FormField>
    );
  },
);
TextInput.displayName = 'TextInput';
