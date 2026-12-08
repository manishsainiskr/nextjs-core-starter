import { AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RetryButton } from './RetryButton';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this content. Please try again.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        'border-destructive/30 bg-destructive/5 flex flex-col items-center justify-center rounded-lg border px-6 py-10 text-center',
        className,
      )}
    >
      <AlertTriangle className="text-destructive mb-3 h-7 w-7" aria-hidden="true" />
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="text-muted-foreground mt-1 max-w-md text-sm">{description}</p>
      {onRetry ? (
        <div className="mt-4">
          <RetryButton onClick={onRetry} />
        </div>
      ) : null}
    </div>
  );
}
