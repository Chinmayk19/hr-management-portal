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
  hasChanges,
}) => {
  const selectClass =
    "h-11 w-full min-w-0 cursor-pointer rounded-lg border border-border bg-surface px-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 sm:px-3";

  return (
    <div className="grid min-w-0 grid-cols-2 gap-3 border-b border-border p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto]">

      <div className="relative col-span-2 min-w-0 lg:col-span-1">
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
          className="h-11 w-full min-w-0 rounded-lg border border-border bg-surface pl-10 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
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
        disabled={!hasChanges}
        className="col-span-2 flex h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-3 text-sm text-text-secondary transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-40 lg:col-span-1"
      >
        <RotateCcw size={16} className="shrink-0" />
        Reset
      </button>
    </div>
  );
};

export default EmployeeFilters;