import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { TextInput } from '@/components/forms/TextInput';
import { DataTable, type DataColumn } from '@/components/data-display/DataTable';
import { ConfirmDialog } from '@/components/feedback/ConfirmDialog';

interface Item {
  id: string;
  name: string;
}

describe('Reusable UI Components', () => {
  it('renders TextInput with label and accessible error state', () => {
    render(<TextInput label="Email" error="Email is required" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Email is required');
  });

  it('renders DataTable rows and empty state', () => {
    const columns: DataColumn<Item>[] = [
      { key: 'name', header: 'Name', cell: (item) => item.name },
    ];
    const { rerender } = render(
      <DataTable data={[{ id: '1', name: 'Alpha' }]} columns={columns} getRowKey={(r) => r.id} />,
    );
    expect(screen.getByText('Alpha')).toBeInTheDocument();

    rerender(
      <DataTable data={[]} columns={columns} getRowKey={(r) => r.id} emptyTitle="Nothing here" />,
    );
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  it('invokes onConfirm from ConfirmDialog', () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Confirm"
        confirmLabel="Proceed"
        onConfirm={onConfirm}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Proceed' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
