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
    totalEmployees === 0 ? 0 : (currentPage - 1) * limit + 1;

  const end = Math.min(currentPage * limit, totalEmployees);

  const buttonClass =
    "flex size-9 cursor-pointer items-center justify-center rounded-md border border-border hover:bg-background disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border px-4 py-4">
      <p className="text-sm text-text-secondary">
        Showing {start.toLocaleString("en-IN")}–
        {end.toLocaleString("en-IN")} of{" "}
        {totalEmployees.toLocaleString("en-IN")} employees
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <label
            htmlFor="page-size"
            className="text-sm text-text-secondary"
          >
            Rows per page
          </label>

          <select
            id="page-size"
            value={limit}
            disabled={isFetching}
            onChange={(event) =>
              onPageSizeChange(Number(event.target.value))
            }
            className="h-9 cursor-pointer rounded-md border border-border bg-surface px-2 text-sm"
          >
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm font-medium">
          Page {totalPages === 0 ? 0 : currentPage} of{" "}
          {totalPages}
        </p>

        <div className="flex items-center gap-1">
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
            onClick={() => onPageChange(currentPage - 1)}
            className={buttonClass}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            aria-label="Next page"
            title="Next page"
            disabled={!hasNextPage || isFetching}
            onClick={() => onPageChange(currentPage + 1)}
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
        </div>
      </div>
    </div>
  );
};

export default EmployeePagination;