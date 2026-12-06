import { cn } from "../../../utils/cn";

const statusStyles = {
  Active: "bg-green-100 text-green-700",
  Inactive: "bg-red-100 text-red-700",
  "On Leave": "bg-amber-100 text-amber-700",
};

const EmployeeStatusBadge = ({ status }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        statusStyles[status] || "bg-slate-100 text-slate-700"
      )}
    >
      {status}
    </span>
  );
};

export default EmployeeStatusBadge;