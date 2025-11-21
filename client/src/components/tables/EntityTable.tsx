import { useState, useCallback, useMemo } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  width?: string;
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

interface EntityTableProps<T extends Record<string, any>> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (row: T) => void;
  onRowAction?: (action: string, row: T) => void;
  keyField?: keyof T;
  className?: string;
  emptyMessage?: string;
  striped?: boolean;
}

type SortDirection = 'asc' | 'desc' | null;

export function EntityTable<T extends Record<string, any>>({
  columns,
  data,
  onRowClick,
  onRowAction,
  keyField = 'id' as keyof T,
  className = '',
  emptyMessage = 'No data available',
  striped = true,
}: EntityTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [focusedRow, setFocusedRow] = useState<number>(-1);

  const handleSort = useCallback((key: keyof T) => {
    if (sortKey === key) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortDirection(null);
        setSortKey(null);
      }
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  }, [sortKey, sortDirection]);

  const sortedData = useMemo(() => {
    if (!sortKey || !sortDirection) return data;

    const sorted = [...data].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
      }

      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();
      return sortDirection === 'asc'
        ? aStr.localeCompare(bStr)
        : bStr.localeCompare(aStr);
    });

    return sorted;
  }, [data, sortKey, sortDirection]);

  const handleKeyDown = (
    e: React.KeyboardEvent,
    rowIndex: number,
    row: T
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onRowClick?.(row);
    } else if (e.key === 'ArrowDown' && rowIndex < sortedData.length - 1) {
      setFocusedRow(rowIndex + 1);
    } else if (e.key === 'ArrowUp' && rowIndex > 0) {
      setFocusedRow(rowIndex - 1);
    }
  };

  const SortIcon = ({
    column,
  }: {
    column: Column<T>;
  }) => {
    if (!column.sortable) return null;

    if (sortKey === column.key) {
      return sortDirection === 'asc' ? (
        <ChevronUp size={16} className="text-green-600" />
      ) : (
        <ChevronDown size={16} className="text-green-600" />
      );
    }

    return <ChevronsUpDown size={16} className="text-slate-400" />;
  };

  if (sortedData.length === 0) {
    return (
      <div className={`
        bg-white rounded-2xl p-8
        shadow-[0_4px_14px_rgba(0,0,0,0.05)]
        border border-slate-100/50
        text-center
        ${className}
      `}>
        <p className="text-slate-500 font-medium">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        bg-white rounded-2xl overflow-hidden
        shadow-[0_4px_14px_rgba(0,0,0,0.05)]
        border border-slate-100/50
        ${className}
      `}
    >
      <div className="overflow-x-auto">
        <table className="w-full" role="grid">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100/50">
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  className={`
                    px-6 py-4 text-left text-xs font-semibold
                    text-slate-700 uppercase tracking-wider
                    ${column.sortable ? 'cursor-pointer hover:bg-slate-100/50 transition-colors' : ''}
                  `}
                  style={{ width: column.width }}
                  onClick={() => column.sortable && handleSort(column.key)}
                  role={column.sortable ? 'columnheader' : undefined}
                  aria-sort={
                    sortKey === column.key
                      ? sortDirection === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : undefined
                  }
                >
                  <div className="flex items-center gap-2">
                    <span>{column.label}</span>
                    {column.sortable && <SortIcon column={column} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, rowIndex) => (
              <motion.tr
                key={String(row[keyField])}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: rowIndex * 0.02 }}
                onClick={() => onRowClick?.(row)}
                onKeyDown={(e) => handleKeyDown(e, rowIndex, row)}
                onFocus={() => setFocusedRow(rowIndex)}
                onBlur={() => setFocusedRow(-1)}
                className={`
                  border-b border-slate-100/50
                  transition-all duration-200
                  ${onRowClick ? 'cursor-pointer hover:bg-slate-50/50' : ''}
                  ${striped && rowIndex % 2 === 1 ? 'bg-slate-50/30' : ''}
                  ${focusedRow === rowIndex ? 'bg-green-50/40 ring-2 ring-inset ring-green-500/30' : ''}
                  focus:outline-none
                `}
                role="row"
                tabIndex={focusedRow === rowIndex ? 0 : -1}
              >
                {columns.map((column) => (
                  <td
                    key={`${String(row[keyField])}-${String(column.key)}`}
                    className="px-6 py-4 text-sm text-slate-700"
                    role="gridcell"
                  >
                    {column.render
                      ? column.render(row[column.key], row)
                      : String(row[column.key])}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Accessibility info */}
      <div className="sr-only" role="status" aria-live="polite">
        Showing {sortedData.length} items
        {sortKey && ` sorted by ${String(sortKey)} in ${sortDirection} order`}
      </div>
    </motion.div>
  );
}

export default EntityTable;
