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
    <p className="text-xs font-medium text-text-secondary">
      {label}
    </p>

    <div className="text-sm font-medium wrap-anywhere">
      {value}
    </div>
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
        <div className="space-y-4 animate-pulse">
          <div className="h-16 rounded-lg bg-slate-100" />
          <div className="h-40 rounded-lg bg-slate-100" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center gap-4 py-8">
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
        <div className="w-full min-w-0 space-y-6">
          <div className="flex min-w-0 items-start gap-4 rounded-lg bg-background p-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {`${employee.firstName[0]}${employee.lastName[0]}`.toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-semibold wrap-anywhere">
                {employee.firstName} {employee.lastName}
              </h3>

              <p className="mt-1 text-sm text-text-secondary wrap-anywhere">
                {employee.designation}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <DetailField
              label="Employee ID"
              value={employee.employeeId}
            />

            <DetailField
              label="Status"
              value={
                <EmployeeStatusBadge status={employee.status} />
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
              value={currencyFormatter.format(employee.salary)}
            />

            <DetailField
              label="Joining Date"
              value={dateFormatter.format(
                new Date(employee.joiningDate)
              )}
            />
          </div>

          <div className="flex justify-end border-t border-border pt-4">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
};

export default ViewEmployeeModal;
