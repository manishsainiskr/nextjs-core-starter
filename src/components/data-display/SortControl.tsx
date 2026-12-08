'use client';

import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { SortDirection } from '@/types/api';

export interface SortControlProps {
  label: string;
  active: boolean;
  direction?: SortDirection;
  onToggle: () => void;
}

export function SortControl({ label, active, direction = 'asc', onToggle }: SortControlProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={onToggle}
      className="-ml-2 h-8 gap-1.5 font-semibold"
      aria-label={`Sort by ${label}`}
    >
      <span>{label}</span>
      {!active ? (
        <ArrowUpDown className="text-muted-foreground h-3.5 w-3.5" aria-hidden="true" />
      ) : direction === 'asc' ? (
        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </Button>
  );
}
