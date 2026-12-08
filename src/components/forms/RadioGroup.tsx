import { useId } from 'react';
import { FormField } from './FormField';
import type { SelectOption } from './Select';

export interface RadioGroupProps {
  name: string;
  label?: string;
  error?: string;
  options: readonly SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export function RadioGroup({
  name,
  label,
  error,
  options,
  value,
  onChange,
  required,
}: RadioGroupProps) {
  const generatedId = useId();

  return (
    <FormField id={generatedId} label={label} error={error} required={required}>
      <div role="radiogroup" aria-label={label ?? name} className="flex flex-col gap-2">
        {options.map((opt) => (
          <label key={opt.value} className="inline-flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              disabled={opt.disabled}
              onChange={(e) => onChange(e.target.value)}
              className="accent-primary h-4 w-4"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </FormField>
  );
}
