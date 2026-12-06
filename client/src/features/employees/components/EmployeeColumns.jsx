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
    accessorKey: "firstName",
    header: "Employee",
    enableSorting: true,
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
    enableSorting: false,
  },
  {
    accessorKey: "department",
    header: "Department",
    enableSorting: true,
  },
  {
    accessorKey: "designation",
    header: "Designation",
    enableSorting: false,
  },
  {
    accessorKey: "salary",
    header: "Salary",
    enableSorting: true,
    cell: ({ getValue }) =>
      currencyFormatter.format(getValue()),
  },
  {
    accessorKey: "joiningDate",
    header: "Joining Date",
    enableSorting: true,
    cell: ({ getValue }) =>
      dateFormatter.format(new Date(getValue())),
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    cell: ({ getValue }) => (
      <EmployeeStatusBadge status={getValue()} />
    ),
  },
];