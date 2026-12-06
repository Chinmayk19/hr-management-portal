import { useEmployees } from "../features/employees/hooks/useEmployees";
import EmployeeTable from "../features/employees/components/EmployeeTable";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const EmployeesPage = () => {
  const {
    data,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useEmployees({
    page: 1,
    limit: 10,
  });

  const pagination = data?.pagination;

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

      {isError && !data ? (
        <Card className="flex flex-col items-center gap-4">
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
        </Card>
      ) : (
        <Card className="min-w-0 overflow-hidden !p-0">
          <EmployeeTable
            employees={data?.data}
            isLoading={isPending}
          />

          {pagination && (
            <div className="border-t border-border px-4 py-4 text-sm text-text-secondary">
              Showing {data.data.length} of{" "}
              {pagination.totalEmployees.toLocaleString("en-IN")}{" "}
              employees
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default EmployeesPage;