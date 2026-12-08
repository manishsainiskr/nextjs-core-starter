import * as React from 'react';
import { cn } from '@/lib/utils';
import { FormError } from './FormError';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  error?: string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ id, name, label, error, className, ...props }, ref) => {
    const generatedId = React.useId();
    const fieldId = id ?? name ?? generatedId;

    return (
      <div className="space-y-1">
        <label htmlFor={fieldId} className="inline-flex cursor-pointer items-center gap-2 text-sm">
          <input
            ref={ref}
            id={fieldId}
            name={name}
            type="checkbox"
            aria-invalid={Boolean(error)}
            className={cn(
              'border-input accent-primary focus-visible:outline-ring h-4 w-4 rounded border focus-visible:outline-2',
              className,
            )}
            {...props}
          />
          <span>{label}</span>
        </label>
        <FormError message={error} />
      </div>
    );
  },
);
Checkbox.displayName = 'Checkbox';
