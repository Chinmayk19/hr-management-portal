import { Eye, Pencil, Trash2 } from "lucide-react";
import { cn } from "../../../utils/cn";

const EmployeeActions = ({
  employee,
  onView,
  onEdit,
  onDelete,
  compact = true,
}) => {
  const fullName = `${employee.firstName} ${employee.lastName}`;

  const buttonClassName = cn(
    "flex shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors",
    compact ? "size-7" : "size-11"
  );

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        title="View employee"
        aria-label={`View ${fullName}`}
        onClick={() => onView(employee._id)}
        className={cn(
          buttonClassName,
          "hover:bg-primary/10 hover:text-primary"
        )}
      >
        <Eye size={compact ? 16 : 19} />
      </button>

      <button
        type="button"
        title="Edit employee"
        aria-label={`Edit ${fullName}`}
        onClick={() => onEdit(employee._id)}
        className={cn(
          buttonClassName,
          "hover:bg-primary/10 hover:text-primary"
        )}
      >
        <Pencil size={compact ? 16 : 19} />
      </button>

      <button
        type="button"
        title="Delete employee"
        aria-label={`Delete ${fullName}`}
        onClick={() => onDelete(employee)}
        className={cn(
          buttonClassName,
          "hover:bg-red-50 hover:text-danger"
        )}
      >
        <Trash2 size={compact ? 16 : 19} />
      </button>
    </div>
  );
};

export default EmployeeActions;