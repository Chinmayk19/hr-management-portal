import DataTable from "../../../components/ui/DataTable";
import { employeeColumns } from "./EmployeeColumns";

const EMPTY_EMPLOYEES = [];

const EmployeeTable = ({
  employees,
  isLoading,
  sorting,
  onSortingChange,
}) => {
  return (
    <DataTable
      data={employees ?? EMPTY_EMPLOYEES}
      columns={employeeColumns}
      isLoading={isLoading}
      getRowId={(row) => row._id}
      emptyMessage="No employees found."
      sorting={sorting}
      onSortingChange={onSortingChange}
    />
  );
};

export default EmployeeTable;