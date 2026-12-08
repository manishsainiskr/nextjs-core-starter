import { Badge, type BadgeProps } from '@/components/ui/badge';

export type StatusTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

const TONE_TO_VARIANT: Record<StatusTone, BadgeProps['variant']> = {
  neutral: 'secondary',
  success: 'success',
  warning: 'warning',
  danger: 'destructive',
  info: 'info',
};

export interface StatusBadgeProps {
  label: string;
  tone?: StatusTone;
  className?: string;
}

export function StatusBadge({ label, tone = 'neutral', className }: StatusBadgeProps) {
  return (
    <Badge variant={TONE_TO_VARIANT[tone]} className={className}>
      {label}
    </Badge>
  );
}
