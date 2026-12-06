import { useMemo } from "react";
import DataTable from "../../../components/ui/DataTable";
import { getEmployeeColumns } from "./EmployeeColumns";

const EMPTY_EMPLOYEES = [];

const getRowId = (row) => row._id;

const EmployeeTable = ({
  employees,
  isLoading,
  sorting,
  onSortingChange,
  onView,
  onEdit,
  onDelete,
  scrollResetKey,
}) => {
  const columns = useMemo(
    () =>
      getEmployeeColumns({
        onView,
        onEdit,
        onDelete,
      }),
    [onView, onEdit, onDelete]
  );

  return (
    <DataTable
      data={employees ?? EMPTY_EMPLOYEES}
      columns={columns}
      isLoading={isLoading}
      getRowId={getRowId}
      emptyMessage="No employees found."
      sorting={sorting}
      onSortingChange={onSortingChange}
      scrollResetKey={scrollResetKey}
    />
  );
};

export default EmployeeTable;