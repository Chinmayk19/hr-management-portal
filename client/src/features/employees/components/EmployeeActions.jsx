import { Eye, Pencil, Trash2 } from "lucide-react";

const EmployeeActions = ({
  employee,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        title="View employee"
        aria-label={`View ${employee.firstName} ${employee.lastName}`}
        onClick={() => onView(employee._id)}
        className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-primary/10 hover:text-primary"
      >
        <Eye size={16} />
      </button>

      <button
        type="button"
        title="Edit employee"
        aria-label={`Edit ${employee.firstName} ${employee.lastName}`}
        onClick={() => onEdit(employee._id)}
        className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-primary/10 hover:text-primary"
      >
        <Pencil size={16} />
      </button>

      <button
        type="button"
        title="Delete employee"
        aria-label={`Delete ${employee.firstName} ${employee.lastName}`}
        onClick={() => onDelete(employee)}
        className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-red-50 hover:text-danger"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
};

export default EmployeeActions;