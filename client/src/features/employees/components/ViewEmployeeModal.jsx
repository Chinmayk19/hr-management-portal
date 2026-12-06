import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";
import EmployeeStatusBadge from "./EmployeeStatusBadge";
import { useEmployee } from "../hooks/useEmployee";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const DetailField = ({ label, value }) => (
  <div className="min-w-0 space-y-1">
    <dt className="text-xs font-medium text-text-secondary">
      {label}
    </dt>

    <dd className="wrap-anywhere text-sm font-medium">
      {value}
    </dd>
  </div>
);

const ViewEmployeeModal = ({ employeeId, onClose }) => {
  const {
    data: employee,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useEmployee(employeeId);

  return (
    <Modal
      isOpen={Boolean(employeeId)}
      onClose={onClose}
      title="Employee Details"
      description="View employee information."
      size="lg"
    >
      {isPending ? (
        <div
          role="status"
          aria-label="Loading employee details"
          className="animate-pulse space-y-4"
        >
          <div className="h-16 rounded-lg bg-slate-100" />
          <div className="h-40 rounded-lg bg-slate-100" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center gap-4 py-8 text-center">
          <p className="text-sm text-danger">
            Unable to load employee details.
          </p>

          <Button
            variant="outline"
            onClick={() => refetch()}
            isLoading={isFetching}
          >
            Try Again
          </Button>
        </div>
      ) : employee ? (
        <div className="w-full min-w-0 space-y-4 sm:space-y-6">
          <div className="flex min-w-0 items-start gap-3 rounded-lg bg-background p-3 sm:gap-4 sm:p-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-base font-semibold text-primary sm:size-14 sm:text-lg">
              {`${employee.firstName[0]}${employee.lastName[0]}`.toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="wrap-anywhere text-base font-semibold sm:text-lg">
                {employee.firstName} {employee.lastName}
              </h3>

              <p className="mt-1 wrap-anywhere text-sm text-text-secondary">
                {employee.designation}
              </p>
            </div>
          </div>

          <dl className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <DetailField
              label="Employee ID"
              value={employee.employeeId}
            />

            <DetailField
              label="Status"
              value={
                <EmployeeStatusBadge
                  status={employee.status}
                />
              }
            />

            <DetailField
              label="Email Address"
              value={employee.email}
            />

            <DetailField
              label="Department"
              value={employee.department}
            />

            <DetailField
              label="Salary"
              value={currencyFormatter.format(
                employee.salary
              )}
            />

            <DetailField
              label="Joining Date"
              value={dateFormatter.format(
                new Date(employee.joiningDate)
              )}
            />
          </dl>

          <div className="flex justify-end border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="min-h-11 w-full justify-center sm:min-h-10 sm:w-auto"
            >
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
};

export default ViewEmployeeModal;