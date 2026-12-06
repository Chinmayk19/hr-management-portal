import { useDashboardStats } from "../features/dashboard/hooks/useDashboardStats";
import DashboardStats from "../features/dashboard/components/DashboardStats";
import DepartmentChart from "../features/dashboard/components/DepartmentChart";
import EmployeeStatusChart from "../features/dashboard/components/EmployeeStatusChart";
import SalaryStats from "../features/dashboard/components/SalaryStats";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const DashboardPage = () => {
  const { data, isPending, isError, refetch, isFetching } =
    useDashboardStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard Overview
        </h1>

        <p className="mt-1 text-sm text-text-secondary">
          Monitor and manage your workforce.
        </p>
      </div>

      {isPending ? (
        <div
          role="status"
          aria-label="Loading dashboard statistics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <Card key={index} className="animate-pulse">
              <div className="h-4 w-28 rounded bg-slate-200" />
              <div className="mt-4 h-8 w-20 rounded bg-slate-200" />
            </Card>
          ))}
        </div>
      ) : isError && !data ? (
        <Card className="flex flex-col items-center gap-4">
          <p className="text-danger">
            Unable to load dashboard statistics.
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
        <>
          <DashboardStats overview={data.overview} />

          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <DepartmentChart
              data={data.departmentDistribution}
            />

            <EmployeeStatusChart
              overview={data.overview}
            />
          </div>

          <SalaryStats overview={data.overview} />
        </>
      )}
    </div>
  );
};

export default DashboardPage;