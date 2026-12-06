import { useMemo } from "react";

import DataTable from "../../../components/ui/DataTable";
import { useMediaQuery } from "../../../hooks/useMediaQuery";

import { getEmployeeColumns } from "./EmployeeColumns";
import EmployeeCardList from "./EmployeeCardList";
import EmployeeSortControl from "./EmployeeSortControl";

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
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const isWideDesktop = useMediaQuery("(min-width: 1280px)");

  const compact = !isWideDesktop;

  const employeeData = employees ?? EMPTY_EMPLOYEES;

  const columns = useMemo(
    () =>
      getEmployeeColumns({
        onView,
        onEdit,
        onDelete,
        compact,
      }),
    [onView, onEdit, onDelete, compact]
  );

  return (
    <>
      {!isWideDesktop && (
        <EmployeeSortControl
          sorting={sorting}
          onSortingChange={onSortingChange}
        />
      )}

      {isDesktop ? (
        <DataTable
          key={compact ? "compact" : "full"}
          data={employeeData}
          columns={columns}
          isLoading={isLoading}
          getRowId={getRowId}
          emptyMessage="No employees found."
          sorting={sorting}
          onSortingChange={onSortingChange}
          scrollResetKey={scrollResetKey}
        />
      ) : (
        <EmployeeCardList
          employees={employeeData}
          isLoading={isLoading}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          scrollResetKey={scrollResetKey}
        />
      )}
    </>
  );
};

export default EmployeeTable;