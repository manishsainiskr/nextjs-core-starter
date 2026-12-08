import { RefreshCw } from 'lucide-react';
import { Button, type ButtonProps } from '@/components/ui/button';

export interface RetryButtonProps extends ButtonProps {
  label?: string;
}

export function RetryButton({ label = 'Try again', ...props }: RetryButtonProps) {
  return (
    <Button variant="outline" {...props}>
      <RefreshCw className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </Button>
  );
}
