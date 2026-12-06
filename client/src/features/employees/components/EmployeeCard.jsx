import EmployeeStatusBadge from "./EmployeeStatusBadge";
import EmployeeActions from "./EmployeeActions";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const EmployeeCard = ({
  employee,
  onView,
  onEdit,
  onDelete,
}) => {
  const {
    firstName,
    lastName,
    employeeId,
    department,
    designation,
    salary,
    status,
  } = employee;

  const fullName = `${firstName} ${lastName}`;

  const initials =
    `${firstName[0] || ""}${lastName[0] || ""}`.toUpperCase();

  return (
    <article className="min-w-0 rounded-xl border border-border bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {initials}
          </div>

          <div className="min-w-0">
            <h3 className="wrap-anywhere text-sm font-semibold">
              {fullName}
            </h3>

            <p className="wrap-anywhere text-xs text-text-secondary">
              {employeeId}
            </p>
          </div>
        </div>

        <EmployeeStatusBadge status={status} />
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-4">
        <div className="min-w-0">
          <dt className="text-xs text-text-secondary">
            Department
          </dt>

          <dd className="mt-1 wrap-anywhere text-sm font-medium">
            {department}
          </dd>
        </div>

        <div className="min-w-0">
          <dt className="text-xs text-text-secondary">
            Salary
          </dt>

          <dd className="mt-1 wrap-anywhere text-sm font-medium tabular-nums">
            {currencyFormatter.format(salary)}
          </dd>
        </div>

        <div className="col-span-2 min-w-0">
          <dt className="text-xs text-text-secondary">
            Designation
          </dt>

          <dd className="mt-1 wrap-anywhere text-sm font-medium">
            {designation}
          </dd>
        </div>
      </dl>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2">
        <span className="text-xs text-text-secondary">
          Employee actions
        </span>

        <EmployeeActions
          employee={employee}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          compact={false}
        />
      </div>
    </article>
  );
};

export default EmployeeCard;