import EmployeeStatusBadge from "./EmployeeStatusBadge";

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const employeeColumns = [
  {
    id: "employee",
    header: "Employee",
    cell: ({ row }) => {
      const { firstName, lastName, employeeId } = row.original;

      const initials =
        `${firstName[0]}${lastName[0]}`.toUpperCase();

      return (
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {initials}
          </div>

          <div>
            <p className="font-medium">
              {firstName} {lastName}
            </p>

            <p className="text-xs text-text-secondary">
              {employeeId}
            </p>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "department",
    header: "Department",
  },
  {
    accessorKey: "designation",
    header: "Designation",
  },
  {
    accessorKey: "salary",
    header: "Salary",
    cell: ({ getValue }) =>
      currencyFormatter.format(getValue()),
  },
  {
    accessorKey: "joiningDate",
    header: "Joining Date",
    cell: ({ getValue }) =>
      dateFormatter.format(new Date(getValue())),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <EmployeeStatusBadge status={getValue()} />
    ),
  },
];