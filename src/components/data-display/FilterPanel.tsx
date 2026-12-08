import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface FilterPanelProps {
  children: ReactNode;
  onReset?: () => void;
  className?: string;
}

export function FilterPanel({ children, onReset, className }: FilterPanelProps) {
  return (
    <div
      className={cn(
        'border-border bg-card flex flex-wrap items-end justify-between gap-4 rounded-lg border p-4',
        className,
      )}
    >
      <div className="flex flex-1 flex-wrap items-end gap-3">{children}</div>
      {onReset ? (
        <Button variant="ghost" size="sm" onClick={onReset}>
          Reset filters
        </Button>
      ) : null}
    </div>
  );
}
