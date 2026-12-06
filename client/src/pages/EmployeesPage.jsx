import { Plus } from "lucide-react";
import Button from "../components/ui/Button";

const EmployeesPage = () => {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold">Employees</h1>
        <p className="mt-1 text-sm text-text-secondary">
          View and manage employee records.
        </p>
      </div>

      <Button>
        <Plus size={18} />
        Add Employee
      </Button>
    </div>
  );
};

export default EmployeesPage;