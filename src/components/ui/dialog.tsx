'use client';

import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
}: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="bg-background/80 fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="fixed inset-0" onClick={() => onOpenChange(false)} aria-hidden="true" />
      <div
        className={cn(
          'border-border bg-card text-card-foreground relative z-10 w-full max-w-lg rounded-lg border p-6 shadow-lg',
          className,
        )}
      >
        <button
          type="button"
          onClick={() => onOpenChange(false)}
          aria-label="Close dialog"
          className="text-muted-foreground hover:text-foreground absolute top-4 right-4 rounded-sm p-1 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
        {title ? <h2 className="text-lg font-semibold tracking-tight">{title}</h2> : null}
        {description ? <p className="text-muted-foreground mt-1 text-sm">{description}</p> : null}
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}
