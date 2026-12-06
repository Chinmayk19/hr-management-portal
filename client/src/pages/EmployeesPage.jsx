import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { useEmployees } from "../features/employees/hooks/useEmployees";
import EmployeeTable from "../features/employees/components/EmployeeTable";
import EmployeePagination from "../features/employees/components/EmployeePagination";
import EmployeeFilters from "../features/employees/components/EmployeeFilters";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const EmployeesPage = () => {
  const [paginationState, setPaginationState] = useState({
    page: 1,
    limit: 10,
  });

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [status, setStatus] = useState("");
  const [sorting, setSorting] = useState([]);

  const debouncedSearch = useDebounce(search.trim(), 300);

  const isSearchPending = search.trim() !== debouncedSearch;

  const currentSort = sorting[0];

  const params = {
    page: paginationState.page,
    limit: paginationState.limit,
    ...(debouncedSearch && { search: debouncedSearch }),
    ...(department && { department }),
    ...(status && { status }),
    ...(currentSort && {
      sortBy: currentSort.id,
      sortOrder: currentSort.desc ? "desc" : "asc",
    }),
  };

  const {
    data,
    isPending,
    isError,
    isFetching,
    isPlaceholderData,
    refetch,
  } = useEmployees(params);

  const pagination = data?.pagination;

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

  const handleSortingChange = (updater) => {
    setSorting(updater);
    resetPage();
  };

  const handleResetFilters = () => {
    setSearch("");
    setDepartment("");
    setStatus("");
    resetPage();
  };

  return (
    <div className="min-w-0 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Employees
        </h1>

        <p className="mt-1 text-sm text-text-secondary">
          Manage your organization's workforce.
        </p>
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
        />

        {isError && !data ? (
          <div className="flex flex-col items-center gap-4 p-8">
            <p className="text-danger">
              Unable to load employees.
            </p>

            <Button
              variant="outline"
              onClick={() => refetch()}
              isLoading={isFetching}
            >
              Try Again
            </Button>
          </div>
        ) : (
          <>
            <div
              className={
                isPlaceholderData || isSearchPending
                  ? "opacity-60 transition-opacity"
                  : "transition-opacity"
              }
              aria-busy={isFetching || isSearchPending}
            >
              <EmployeeTable
                employees={data?.data}
                isLoading={isPending}
                sorting={sorting}
                onSortingChange={handleSortingChange}
              />
            </div>

            {pagination && (
              <EmployeePagination
                pagination={pagination}
                onPageChange={handlePageChange}
                onPageSizeChange={handlePageSizeChange}
                isFetching={isFetching || isSearchPending}
              />
            )}
          </>
        )}
      </Card>
    </div>
  );
};

export default EmployeesPage;