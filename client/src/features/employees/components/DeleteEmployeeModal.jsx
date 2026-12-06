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
    const name =
      `${employee.firstName} ${employee.lastName}`;

    deleteMutation.mutate(id, {
      onSuccess: () => {
        toast.success(`${name} deleted successfully`, {
          duration: 10000,
          action: {
            label: "Undo",
            onClick: async () => {
              try {
                await restoreMutation.mutateAsync(id);

                toast.success(
                  "Employee restored successfully"
                );
              } catch (error) {
                toast.error(
                  error?.response?.data?.message ||
                  "Unable to restore employee"
                );
              }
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
        <div className="min-w-0 space-y-4 sm:space-y-5">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-red-100 text-danger sm:size-12">
              <AlertTriangle size={24} />
            </div>

            <div className="min-w-0 space-y-2">
              <p className="wrap-anywhere text-sm">
                Are you sure you want to delete{" "}
                <strong>
                  {employee.firstName}{" "}
                  {employee.lastName}
                </strong>
                ?
              </p>

              <p className="text-sm text-text-secondary">
                This employee will be removed from the
                employee list and dashboard statistics.
              </p>

              <p className="text-xs text-text-secondary">
                You can undo this action immediately
                after deletion.
              </p>
            </div>
          </div>

          {serverError && (
            <div
              role="alert"
              className="wrap-anywhere rounded-lg bg-red-50 p-3 text-sm text-danger"
            >
              {serverError}
            </div>
          )}

          <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end sm:gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={deleteMutation.isPending}
              className="min-h-11 w-full justify-center sm:min-h-10 sm:w-auto"
            >
              Cancel
            </Button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-lg bg-danger px-4 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-10 sm:w-auto"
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