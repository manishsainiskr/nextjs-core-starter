'use client';

import { useId } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { FormField } from './FormField';
import type { SelectOption } from './Select';

export interface MultiSelectProps {
  id?: string;
  label?: string;
  description?: string;
  error?: string;
  options: readonly SelectOption[];
  value: readonly string[];
  onChange: (next: string[]) => void;
  required?: boolean;
}

export function MultiSelect({
  id,
  label,
  description,
  error,
  options,
  value,
  onChange,
  required,
}: MultiSelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  const toggleOption = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((item) => item !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  return (
    <FormField
      id={fieldId}
      label={label}
      description={description}
      error={error}
      required={required}
    >
      <div
        id={fieldId}
        role="group"
        aria-label={label ?? 'Multi select options'}
        className="border-input bg-background flex flex-wrap gap-2 rounded-md border p-2"
      >
        {options.map((opt) => {
          const selected = value.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              disabled={opt.disabled}
              aria-pressed={selected}
              onClick={() => toggleOption(opt.value)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors',
                selected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-secondary text-secondary-foreground hover:bg-accent',
              )}
            >
              {selected ? <Check className="h-3 w-3" aria-hidden="true" /> : null}
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    </FormField>
  );
}
