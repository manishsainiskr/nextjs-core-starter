import * as React from 'react';
import { cn } from '@/lib/utils';
import { FormField } from './FormField';

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  description?: string;
  error?: string;
  options: readonly SelectOption[];
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    { id, name, label, description, error, required, options, placeholder, className, ...props },
    ref,
  ) => {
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
        <select
          ref={ref}
          id={fieldId}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={cn(
            'border-input bg-background text-foreground focus-visible:outline-ring flex h-10 w-full rounded-md border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
            className,
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
      </FormField>
    );
  },
);
Select.displayName = 'Select';
