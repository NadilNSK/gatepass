import type { ReactNode } from 'react';
import { Card } from './Card';

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterSelectConfig {
  id: string;
  label: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
}

export interface FilterToolbarProps {
  searchValue?: string;
  searchPlaceholder?: string;
  onSearchChange?: (value: string) => void;
  filters?: FilterSelectConfig[];
  resultSummary?: string;
  rightSlot?: ReactNode;
}

export function FilterToolbar({
  searchValue,
  searchPlaceholder = 'Search plate, pass ID, driver...',
  onSearchChange,
  filters = [],
  resultSummary,
  rightSlot,
}: FilterToolbarProps) {
  return (
    <Card padding="sm" className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
        {onSearchChange && (
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <span
              className="material-symbols-outlined text-[18px] text-muted-grey absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={searchValue ?? ''}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="w-full h-9 pl-9 pr-3 rounded border border-outline-variant bg-surface font-body text-body-md text-on-surface placeholder:text-muted-grey focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        )}

        {filters.map((filter) => (
          <select
            key={filter.id}
            aria-label={filter.label}
            value={filter.value}
            onChange={(e) => filter.onChange(e.target.value)}
            className="h-9 px-3 rounded border border-outline-variant bg-surface font-body text-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}
      </div>

      {(resultSummary || rightSlot) && (
        <div className="flex items-center gap-3 shrink-0">
          {resultSummary && (
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              {resultSummary}
            </span>
          )}
          {rightSlot}
        </div>
      )}
    </Card>
  );
}
