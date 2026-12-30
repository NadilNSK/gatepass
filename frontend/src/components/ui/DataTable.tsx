import type { ReactNode } from 'react';
import { Card } from './Card';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right' | 'center';
  className?: string;
  render: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string | number;
  emptyTitle?: string;
  emptyDescription?: string;
  loading?: boolean;
  caption?: string;
  onRowClick?: (row: T) => void;
}

const ALIGN_CLASSES = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

export function DataTable<T>({
  columns,
  data,
  rowKey,
  emptyTitle = 'No records found',
  emptyDescription = 'Adjust your filters or add a new record to populate this table.',
  loading = false,
  caption,
  onRowClick,
}: DataTableProps<T>) {
  return (
    <Card padding="none" className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead className="bg-surface-container-low border-b border-outline">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`px-md py-3 font-label text-label-sm uppercase tracking-wider text-on-surface-variant whitespace-nowrap ${
                    ALIGN_CLASSES[col.align ?? 'left']
                  } ${col.className ?? ''}`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline bg-surface">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-md py-xl text-center">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    Loading records...
                  </span>
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-md py-xl text-center">
                  <div className="font-headline text-title-md text-on-surface">{emptyTitle}</div>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1">
                    {emptyDescription}
                  </p>
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={`transition-colors duration-state-change ${
                    onRowClick ? 'cursor-pointer hover:bg-surface-container-low' : 'hover:bg-surface-container-low/50'
                  }`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-md py-3 font-body text-body-md text-on-surface align-middle ${
                        ALIGN_CLASSES[col.align ?? 'left']
                      } ${col.className ?? ''}`}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
