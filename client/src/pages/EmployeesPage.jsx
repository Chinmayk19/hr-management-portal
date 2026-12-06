import { useState, useCallback, useMemo } from "react";
import { LoaderCircle, Plus } from "lucide-react";

import { useDebounce } from "../hooks/useDebounce";
import { useEmployees } from "../features/employees/hooks/useEmployees";

import EmployeeTable from "../features/employees/components/EmployeeTable";
import EmployeePagination from "../features/employees/components/EmployeePagination";
import EmployeeFilters from "../features/employees/components/EmployeeFilters";

import AddEmployeeModal from "../features/employees/components/AddEmployeeModal";
import ViewEmployeeModal from "../features/employees/components/ViewEmployeeModal";
import EditEmployeeModal from "../features/employees/components/EditEmployeeModal";
import DeleteEmployeeModal from "../features/employees/components/DeleteEmployeeModal";

import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const DEFAULT_PAGINATION = {
  page: 1,
  limit: 10,
};

const EmployeesPage = () => {
  const [paginationState, setPaginationState] =
    useState(DEFAULT_PAGINATION);

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [sorting, setSorting] = useState([]);

  const [isAddModalOpen, setIsAddModalOpen] =
    useState(false);

  const [viewEmployeeId, setViewEmployeeId] =
    useState(null);

  const [editEmployeeId, setEditEmployeeId] =
    useState(null);

  const [deleteEmployee, setDeleteEmployee] =
    useState(null);

  const debouncedSearch = useDebounce(search.trim(), 300);

  const isSearchPending =
    search.trim() !== debouncedSearch;

  const currentSort = sorting[0];

  const hasChanges = Boolean(
    search ||
    department ||
    status ||
    sorting.length ||
    paginationState.page !== 1 ||
    paginationState.limit !== 10
  );

  const params = useMemo(
    () => ({
      page: paginationState.page,
      limit: paginationState.limit,

      ...(debouncedSearch && {
        search: debouncedSearch,
      }),

      ...(department && {
        department,
      }),

      ...(status && {
        status,
      }),

      ...(currentSort && {
        sortBy: currentSort.id,
        sortOrder: currentSort.desc ? "desc" : "asc",
      }),
    }),
    [
      paginationState.page,
      paginationState.limit,
      debouncedSearch,
      department,
      status,
      currentSort,
    ]
  );

  const scrollResetKey = JSON.stringify(params);

  const {
    data,
    isPending,
    isError,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useEmployees(params, !isSearchPending);

  const pagination = data?.pagination;

  const isUpdating = isFetching || isSearchPending;

  if (
    pagination &&
    !isUpdating &&
    !isPlaceholderData &&
    !isError &&
    paginationState.page > Math.max(1, pagination.totalPages)
  ) {
    setPaginationState((prev) => ({
      ...prev,
      page: Math.max(1, pagination.totalPages),
    }));
  }

  const resetPage = () => {
    setPaginationState((prev) => ({
      ...prev,
      page: 1,
    }));
  };

  const handlePageChange = (page) => {
    setPaginationState((prev) => ({
      ...prev,
      page,
    }));
  };

  const handlePageSizeChange = (limit) => {
    setPaginationState({
      page: 1,
      limit,
    });
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    resetPage();
  };

  const handleDepartmentChange = (value) => {
    setDepartment(value);
    resetPage();
  };

  const handleStatusChange = (value) => {
    setStatus(value);
    resetPage();
  };

  const handleSortingChange = useCallback((updater) => {
    setSorting(updater);

    setPaginationState((prev) =>
      prev.page === 1
        ? prev
        : { ...prev, page: 1 }
    );
  }, []);

  const handleResetFilters = () => {
    setSearch("");
    setDepartment("");
    setStatus("");
    setSorting([]);
    setPaginationState(DEFAULT_PAGINATION);
  };

  return (
    <div className="min-w-0 space-y-4 sm:space-y-6">

      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">

        <div className="min-w-0">
          <h1 className="text-xl font-bold sm:text-2xl">
            Employees
          </h1>

          <p className="mt-1 text-sm text-text-secondary">
            Manage your organization's workforce.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">

          {isUpdating && !isPending && (
            <div
              role="status"
              className="flex items-center gap-2 text-sm text-text-secondary"
            >
              <LoaderCircle
                size={16}
                className="shrink-0 animate-spin text-primary"
              />

              Updating employees...
            </div>
          )}

          <Button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="min-h-11 w-full justify-center sm:w-auto"
          >
            <Plus size={18} />
            Add Employee
          </Button>
        </div>
      </div>

      <Card className="min-w-0 overflow-hidden !p-0">

        <EmployeeFilters
          search={search}
          department={department}
          status={status}
          onSearchChange={handleSearchChange}
          onDepartmentChange={handleDepartmentChange}
          onStatusChange={handleStatusChange}
          onReset={handleResetFilters}
          hasChanges={hasChanges}
        />

        {isError && !data ? (
          <div className="flex flex-col items-center gap-4 p-6 text-center sm:p-8">
            <p className="text-danger">
              Unable to load employees.
            </p>

            <Button
              variant="outline"
              onClick={() => refetch()}
              disabled={isSearchPending}
              isLoading={isFetching}
            >
              Try Again
            </Button>
          </div>
        ) : (
          <>
            {isError && data && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-red-50 px-3 py-3 text-sm text-danger sm:px-4"
              >
                <p className="min-w-0 flex-1">
                  Unable to refresh employees.
                  Showing previously loaded data.
                </p>

                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => refetch()}
                  className="shrink-0 cursor-pointer font-medium underline disabled:opacity-50"
                >
                  Retry
                </button>
              </div>
            )}

            <div
              className={
                isPlaceholderData || isSearchPending
                  ? "opacity-60 transition-opacity"
                  : "transition-opacity"
              }
              aria-busy={isUpdating}
            >
              <EmployeeTable
                employees={data?.data}
                isLoading={isPending}
                sorting={sorting}
                onSortingChange={handleSortingChange}
                onView={setViewEmployeeId}
                onEdit={setEditEmployeeId}
                onDelete={setDeleteEmployee}
                scrollResetKey={scrollResetKey}
              />
            </div>

            {pagination && (
              <EmployeePagination
                pagination={pagination}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                isFetching={isUpdating}
              />
            )}
          </>
        )}
      </Card>

      <AddEmployeeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <ViewEmployeeModal
        employeeId={viewEmployeeId}
        onClose={() => setViewEmployeeId(null)}
      />

      <EditEmployeeModal
        employeeId={editEmployeeId}
        onClose={() => setEditEmployeeId(null)}
      />

      <DeleteEmployeeModal
        employee={deleteEmployee}
        onClose={() => setDeleteEmployee(null)}
      />
    </div>
  );
};

export default EmployeesPage;