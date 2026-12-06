import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";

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

  return (
    <div className="w-full min-w-0 overflow-hidden">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <colgroup>
          {table.getVisibleLeafColumns().map((column) => (
            <col
              key={column.id}
              style={{
                width: column.columnDef.meta?.width,
              }}
            />
          ))}
        </colgroup>

        <thead className="border-b border-border bg-background">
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
                    className="overflow-hidden px-3 py-3 font-medium text-text-secondary"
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

        <tbody className="divide-y divide-border">
          {isLoading ? (
            Array.from({ length: 10 }, (_, index) => (
              <tr key={index} className="animate-pulse">
                {columns.map((_, columnIndex) => (
                  <td
                    key={columnIndex}
                    className="overflow-hidden px-3 py-4"
                  >
                    <div className="h-4 w-full max-w-24 rounded bg-slate-200" />
                  </td>
                ))}
              </tr>
            ))
          ) : table.getRowModel().rows.length === 0 ? (
            <tr>
              <td
                colSpan={table.getVisibleLeafColumns().length}
                className="px-4 py-12 text-center text-text-secondary"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-background"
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
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;