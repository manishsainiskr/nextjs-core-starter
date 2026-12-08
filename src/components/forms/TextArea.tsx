import * as React from 'react';
import { Textarea, type TextareaProps } from '@/components/ui/textarea';
import { FormField } from './FormField';

export interface TextAreaProps extends TextareaProps {
  label?: string;
  description?: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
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
        <Textarea
          ref={ref}
          id={fieldId}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={className}
          {...props}
        />
      </FormField>
    );
  },
);
TextArea.displayName = 'TextArea';
