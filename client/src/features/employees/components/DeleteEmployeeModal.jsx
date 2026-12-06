import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";

import {
  useDeleteEmployee,
  useRestoreEmployee,
} from "../hooks/useEmployeeMutations";

const DeleteEmployeeModal = ({ employee, onClose }) => {
  const deleteMutation = useDeleteEmployee();
  const restoreMutation = useRestoreEmployee();

  const handleClose = () => {
    if (deleteMutation.isPending) return;

    deleteMutation.reset();
    onClose();
  };

  const handleDelete = () => {
    if (!employee) return;

    const id = employee._id;
    const name = `${employee.firstName} ${employee.lastName}`;

    deleteMutation.mutate(id, {
      onSuccess: () => {
        toast.success(`${name} deleted successfully`, {
          duration: 10000,
          action: {
            label: "Undo",
            onClick: () => {
              restoreMutation.mutate(id, {
                onSuccess: () => {
                  toast.success("Employee restored successfully");
                },
                onError: (error) => {
                  toast.error(
                    error?.response?.data?.message ||
                      "Unable to restore employee"
                  );
                },
              });
            },
          },
        });

        deleteMutation.reset();
        onClose();
      },
    });
  };

  const serverError = deleteMutation.isError
    ? deleteMutation.error?.response?.data?.message ||
      "Unable to delete employee. Please try again."
    : undefined;

  return (
    <Modal
      isOpen={Boolean(employee)}
      onClose={handleClose}
      title="Delete Employee"
      size="md"
      isSubmitting={deleteMutation.isPending}
    >
      {employee && (
        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 text-danger">
              <AlertTriangle size={24} />
            </div>

            <div className="min-w-0 space-y-2">
              <p className="text-sm wrap-anywhere">
                Are you sure you want to delete{" "}
                <strong>
                  {employee.firstName} {employee.lastName}
                </strong>
                ?
              </p>

              <p className="text-sm text-text-secondary">
                This employee will be removed from the
                employee list and dashboard statistics.
              </p>

              <p className="text-xs text-text-secondary">
                You can undo this action immediately after
                deletion.
              </p>
            </div>
          </div>

          {serverError && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-danger wrap-anywhere"
            >
              {serverError}
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={deleteMutation.isPending}
            >
              Cancel
            </Button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-lg bg-danger px-4 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {deleteMutation.isPending
                ? "Deleting..."
                : "Delete Employee"}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default DeleteEmployeeModal;