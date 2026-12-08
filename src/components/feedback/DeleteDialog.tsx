'use client';

import { ConfirmDialog, type ConfirmDialogProps } from './ConfirmDialog';

export type DeleteDialogProps = Omit<ConfirmDialogProps, 'variant' | 'confirmLabel' | 'title'> & {
  title?: string;
  confirmLabel?: string;
};

export function DeleteDialog({
  title = 'Delete item',
  description = 'This action cannot be undone. Are you sure you want to continue?',
  confirmLabel = 'Delete',
  ...props
}: DeleteDialogProps) {
  return (
    <ConfirmDialog
      {...props}
      title={title}
      description={description}
      confirmLabel={confirmLabel}
      variant="destructive"
    />
  );
}
