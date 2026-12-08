import { DataTable, type DataTableProps } from './DataTable';
import { EmptyState } from './EmptyState';

export function ResponsiveTable<T>(props: DataTableProps<T>) {
  if (props.data.length === 0) {
    return (
      <EmptyState
        title={props.emptyTitle ?? 'No records found'}
        description={props.emptyDescription}
      />
    );
  }

  return (
    <>
      <div className="hidden md:block">
        <DataTable {...props} />
      </div>
      <div className="space-y-3 md:hidden">
        {props.data.map((row, idx) => (
          <div
            key={props.getRowKey(row, idx)}
            className="border-border bg-card space-y-2 rounded-lg border p-4 text-sm"
          >
            {props.columns.map((col) => (
              <div key={col.key} className="flex items-start justify-between gap-4">
                <span className="text-muted-foreground font-medium">{col.header}</span>
                <span className="text-right">{col.cell(row)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
