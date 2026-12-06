import { toast } from "sonner";
import Modal from "../../../components/ui/Modal";
import Button from "../../../components/ui/Button";
import EmployeeForm from "./EmployeeForm";
import { useEmployee } from "../hooks/useEmployee";
import { useUpdateEmployee } from "../hooks/useEmployeeMutations";

const EditEmployeeModal = ({ employeeId, onClose }) => {
  const {
    data: employee,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useEmployee(employeeId);

  const updateMutation = useUpdateEmployee();

  const handleClose = () => {
    if (updateMutation.isPending) return;

    updateMutation.reset();
    onClose();
  };

  const handleSubmit = (data) => {
    updateMutation.mutate(
      {
        id: employeeId,
        data,
      },
      {
        onSuccess: () => {
          toast.success("Employee updated successfully");
          updateMutation.reset();
          onClose();
        },
      }
    );
  };

  const serverError = updateMutation.isError
    ? updateMutation.error?.response?.data?.message ||
      "Unable to update employee. Please try again."
    : undefined;

  return (
    <Modal
      isOpen={Boolean(employeeId)}
      onClose={handleClose}
      title="Edit Employee"
      description="Update employee information."
      size="lg"
      isSubmitting={updateMutation.isPending}
    >
      {isPending ? (
        <div className="space-y-4 animate-pulse">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="h-10 rounded-lg bg-slate-100"
            />
          ))}
        </div>
      ) : isError && !employee ? (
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
        <EmployeeForm
          key={employee._id}
          employee={employee}
          onSubmit={handleSubmit}
          onCancel={handleClose}
          isSubmitting={updateMutation.isPending}
          serverError={serverError}
        />
      ) : null}
    </Modal>
  );
};

export default EditEmployeeModal;