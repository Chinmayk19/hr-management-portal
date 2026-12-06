import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const PAGE_SIZES = [10, 25, 50, 100];

const EmployeePagination = ({
  pagination,
  onPageChange,
  onPageSizeChange,
  isFetching,
}) => {
  const {
    currentPage,
    totalPages,
    totalEmployees,
    limit,
    hasNextPage,
    hasPreviousPage,
  } = pagination;

  const start =
    totalEmployees === 0
      ? 0
      : (currentPage - 1) * limit + 1;

  const end = Math.min(
    currentPage * limit,
    totalEmployees
  );

  const buttonClass =
    "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-40 lg:size-9";

  return (
    <div className="flex min-w-0 flex-col gap-4 border-t border-border p-3 sm:p-4 xl:flex-row xl:items-center xl:justify-between">

      <p className="text-center text-sm text-text-secondary xl:text-left">
        Showing {start.toLocaleString("en-IN")}–
        {end.toLocaleString("en-IN")} of{" "}
        {totalEmployees.toLocaleString("en-IN")} employees
      </p>

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between xl:justify-end">

        <div className="flex items-center justify-between gap-3 sm:justify-start">
          <label
            htmlFor="page-size"
            className="text-sm text-text-secondary"
          >
            Employees per page
          </label>

          <select
            id="page-size"
            value={limit}
            disabled={isFetching}
            onChange={(event) =>
              onPageSizeChange(Number(event.target.value))
            }
            className="h-11 cursor-pointer rounded-md border border-border bg-surface px-3 text-sm disabled:cursor-not-allowed disabled:opacity-50 lg:h-9"
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap">

          <p className="text-sm font-medium tabular-nums">
            Page {totalPages === 0 ? 0 : currentPage} of{" "}
            {totalPages}
          </p>

          <nav
            aria-label="Employee pagination"
            className="flex items-center justify-center gap-2 lg:gap-1"
          >
            <button
              type="button"
              aria-label="First page"
              title="First page"
              disabled={!hasPreviousPage || isFetching}
              onClick={() => onPageChange(1)}
              className={buttonClass}
            >
              <ChevronsLeft size={18} />
            </button>

            <button
              type="button"
              aria-label="Previous page"
              title="Previous page"
              disabled={!hasPreviousPage || isFetching}
              onClick={() =>
                onPageChange(currentPage - 1)
              }
              className={buttonClass}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              aria-label="Next page"
              title="Next page"
              disabled={!hasNextPage || isFetching}
              onClick={() =>
                onPageChange(currentPage + 1)
              }
              className={buttonClass}
            >
              <ChevronRight size={18} />
            </button>

            <button
              type="button"
              aria-label="Last page"
              title="Last page"
              disabled={!hasNextPage || isFetching}
              onClick={() => onPageChange(totalPages)}
              className={buttonClass}
            >
              <ChevronsRight size={18} />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
};

export default EmployeePagination;