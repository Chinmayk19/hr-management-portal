import { toast } from "sonner";
import Modal from "../../../components/ui/Modal";
import EmployeeForm from "./EmployeeForm";
import { useCreateEmployee } from "../hooks/useEmployeeMutations";

const AddEmployeeModal = ({ isOpen, onClose }) => {
  const createMutation = useCreateEmployee();

  const handleClose = () => {
    if (createMutation.isPending) return;

    createMutation.reset();
    onClose();
  };

  const handleSubmit = (data) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        toast.success("Employee added successfully");
        createMutation.reset();
        onClose();
      },
    });
  };

  const serverError = createMutation.isError
    ? createMutation.error?.response?.data?.message ||
      "Unable to add employee. Please try again."
    : undefined;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Add Employee"
      description="Enter the details of the new employee."
      size="lg"
      isSubmitting={createMutation.isPending}
    >
      <EmployeeForm
        onSubmit={handleSubmit}
        onCancel={handleClose}
        isSubmitting={createMutation.isPending}
        serverError={serverError}
      />
    </Modal>
  );
};

export default AddEmployeeModal;