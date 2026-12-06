import EmployeeStatusBadge from "./EmployeeStatusBadge";
import EmployeeActions from "./EmployeeActions";
import TruncatedText from "../../../components/ui/TruncatedText";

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

export const getEmployeeColumns = ({ onView, onEdit, onDelete }) => [
  {
    accessorKey: "firstName",
    header: "Employee",
    enableSorting: true,
    meta: {
      width: "17%",
    },
    cell: ({ row }) => {
      const { firstName, lastName, employeeId } = row.original;

      const fullName = `${firstName} ${lastName}`;

      const initials = `${firstName[0]}${lastName[0]}`.toUpperCase();

      return (
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <TruncatedText value={fullName} className="font-medium" />

            <TruncatedText value={employeeId} className="text-xs text-text-secondary" />
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    enableSorting: false,
    meta: {
      width: "17%",
    },
    cell: ({ getValue }) => <TruncatedText value={getValue()} />,
  },
  {
    accessorKey: "department",
    header: "Department",
    enableSorting: true,
    meta: {
      width: "12%",
    },
    cell: ({ getValue }) => <TruncatedText value={getValue()} />,
  },
  {
    accessorKey: "designation",
    header: "Designation",
    enableSorting: false,
    meta: {
      width: "15%",
    },
    cell: ({ getValue }) => <TruncatedText value={getValue()} />,
  },
  {
    accessorKey: "salary",
    header: "Salary",
    enableSorting: true,
    meta: {
      width: "10%",
    },
    cell: ({ getValue }) => <TruncatedText value={currencyFormatter.format(getValue())} />,
  },
  {
    accessorKey: "joiningDate",
    header: "Joining Date",
    enableSorting: true,
    meta: {
      width: "11%",
    },
    cell: ({ getValue }) => <TruncatedText value={dateFormatter.format(new Date(getValue()))} />,
  },
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: false,
    meta: {
      width: "9%",
    },
    cell: ({ getValue }) => (
      <div title={getValue()} className="overflow-hidden">
        <EmployeeStatusBadge status={getValue()} />
      </div>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    meta: {
      width: "124px",
    },
    cell: ({ row }) => <EmployeeActions employee={row.original} onView={onView} onEdit={onEdit} onDelete={onDelete} />,
  },
];
