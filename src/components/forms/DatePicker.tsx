import * as React from 'react';
import { Input, type InputProps } from '@/components/ui/input';
import { FormField } from './FormField';

export interface DatePickerProps extends Omit<InputProps, 'type'> {
  label?: string;
  description?: string;
  error?: string;
}

export const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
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
          type="date"
          required={required}
          aria-invalid={Boolean(error)}
          className={className}
          {...props}
        />
      </FormField>
    );
  },
);
DatePicker.displayName = 'DatePicker';
