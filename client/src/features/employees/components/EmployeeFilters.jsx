import { Search, RotateCcw } from "lucide-react";
import {
  DEPARTMENTS,
  EMPLOYEE_STATUSES,
} from "../constants/employee.constants";

const EmployeeFilters = ({
  search,
  department,
  status,
  onSearchChange,
  onDepartmentChange,
  onStatusChange,
  onReset,
}) => {
  const hasFilters = Boolean(search || department || status);

  const selectClass =
    "h-10 cursor-pointer rounded-lg border border-border bg-surface px-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
      <div className="relative min-w-0 flex-1 basis-64">
        <Search
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
        />

        <input
          type="search"
          value={search}
          maxLength={100}
          aria-label="Search employees"
          placeholder="Search employees..."
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          className="h-10 w-full rounded-lg border border-border bg-surface pl-10 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <select
        value={department}
        aria-label="Filter by department"
        onChange={(event) =>
          onDepartmentChange(event.target.value)
        }
        className={selectClass}
      >
        <option value="">All Departments</option>

        {DEPARTMENTS.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>

      <select
        value={status}
        aria-label="Filter by status"
        onChange={(event) =>
          onStatusChange(event.target.value)
        }
        className={selectClass}
      >
        <option value="">All Statuses</option>

        {EMPLOYEE_STATUSES.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onReset}
        disabled={!hasFilters}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 text-sm text-text-secondary hover:bg-background disabled:cursor-not-allowed disabled:opacity-40"
      >
        <RotateCcw size={16} />
        Reset
      </button>
    </div>
  );
};

export default EmployeeFilters;