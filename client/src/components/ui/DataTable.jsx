import { useRef, useLayoutEffect } from "react";

import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import { useVirtualizer } from "@tanstack/react-virtual";

import {
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";

const VIRTUALIZATION_THRESHOLD = 25;
const ESTIMATED_ROW_HEIGHT = 60;
const OVERSCAN = 5;

const DataTable = ({
  data,
  columns,
  isLoading = false,
  emptyMessage = "No records found.",
  getRowId,
  sorting = [],
  onSortingChange,
}) => {
  "use no memo";

  const tableContainerRef = useRef(null);

  // TanStack Table v8 is incompatible with React Compiler memoization.
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getRowId,
    state: {
      sorting,
    },
    onSortingChange,
    manualSorting: true,
    enableSorting: Boolean(onSortingChange),
    enableMultiSort: false,
    enableSortingRemoval: false,
    sortDescFirst: false,
  });

  const rows = table.getRowModel().rows;

  const visibleColumns = table.getVisibleLeafColumns();

  const shouldVirtualize =
    !isLoading && rows.length > VIRTUALIZATION_THRESHOLD;

  const rowVirtualizer = useVirtualizer({
    count: shouldVirtualize ? rows.length : 0,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    getItemKey: (index) => rows[index].id,
    overscan: OVERSCAN,
    enabled: shouldVirtualize,
  });

  useLayoutEffect(() => {
    if (tableContainerRef.current) {
      tableContainerRef.current.scrollTop = 0;
    }
  }, [data]);

  const virtualRows = rowVirtualizer.getVirtualItems();

  const paddingTop =
    shouldVirtualize && virtualRows.length > 0
      ? virtualRows[0].start
      : 0;

  const paddingBottom =
    shouldVirtualize && virtualRows.length > 0
      ? Math.max(
          0,
          rowVirtualizer.getTotalSize() -
            virtualRows[virtualRows.length - 1].end
        )
      : 0;

  const renderRow = (row, virtualIndex) => (
    <tr
      key={row.id}
      data-index={virtualIndex}
      ref={
        shouldVirtualize
          ? rowVirtualizer.measureElement
          : undefined
      }
      className="border-b border-border transition-colors hover:bg-background"
    >
      {row.getVisibleCells().map((cell) => (
        <td
          key={cell.id}
          className="overflow-hidden px-3 py-3"
        >
          {flexRender(
            cell.column.columnDef.cell,
            cell.getContext()
          )}
        </td>
      ))}
    </tr>
  );

  return (
    <div
      ref={tableContainerRef}
      className={`w-full min-w-0 overflow-x-hidden ${
        shouldVirtualize
          ? "max-h-[600px] overflow-y-auto"
          : "overflow-hidden"
      }`}
    >
      <table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm">
        <colgroup>
          {visibleColumns.map((column) => (
            <col
              key={column.id}
              style={{
                width: column.columnDef.meta?.width,
              }}
            />
          ))}
        </colgroup>

        <thead className="sticky top-0 z-10 bg-background">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const canSort = header.column.getCanSort();

                const sortDirection =
                  header.column.getIsSorted();

                return (
                  <th
                    key={header.id}
                    scope="col"
                    aria-sort={
                      sortDirection === "asc"
                        ? "ascending"
                        : sortDirection === "desc"
                          ? "descending"
                          : undefined
                    }
                    className="overflow-hidden border-b border-border px-3 py-3 font-medium text-text-secondary"
                  >
                    {header.isPlaceholder ? null : canSort ? (
                      <button
                        type="button"
                        onClick={header.column.getToggleSortingHandler()}
                        className="flex w-full min-w-0 cursor-pointer items-center gap-1.5 hover:text-primary"
                      >
                        <span className="truncate">
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </span>

                        {sortDirection === "asc" ? (
                          <ArrowUp
                            size={14}
                            className="shrink-0 text-primary"
                          />
                        ) : sortDirection === "desc" ? (
                          <ArrowDown
                            size={14}
                            className="shrink-0 text-primary"
                          />
                        ) : (
                          <ArrowUpDown
                            size={14}
                            className="shrink-0"
                          />
                        )}
                      </button>
                    ) : (
                      <div className="truncate">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody>
          {isLoading ? (
            Array.from({ length: 10 }, (_, index) => (
              <tr key={index} className="animate-pulse">
                {visibleColumns.map((column) => (
                  <td
                    key={column.id}
                    className="overflow-hidden border-b border-border px-3 py-4"
                  >
                    <div className="h-4 w-full max-w-24 rounded bg-slate-200" />
                  </td>
                ))}
              </tr>
            ))
          ) : rows.length === 0 ? (
            <tr>
              <td
                colSpan={visibleColumns.length}
                className="px-4 py-12 text-center text-text-secondary"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : shouldVirtualize ? (
            <>
              {paddingTop > 0 && (
                <tr aria-hidden="true">
                  <td
                    colSpan={visibleColumns.length}
                    style={{ height: paddingTop }}
                    className="border-0 p-0"
                  />
                </tr>
              )}

              {virtualRows.map((virtualRow) =>
                renderRow(
                  rows[virtualRow.index],
                  virtualRow.index
                )
              )}

              {paddingBottom > 0 && (
                <tr aria-hidden="true">
                  <td
                    colSpan={visibleColumns.length}
                    style={{ height: paddingBottom }}
                    className="border-0 p-0"
                  />
                </tr>
              )}
            </>
          ) : (
            rows.map((row) => renderRow(row))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;