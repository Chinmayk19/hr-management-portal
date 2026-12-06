import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Input from "../../../components/ui/Input";
import Select from "../../../components/ui/Select";
import Button from "../../../components/ui/Button";

import {
  DEPARTMENTS,
  EMPLOYEE_STATUSES,
} from "../constants/employee.constants";

import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "../validation/employee.schema";

import { getEmployeeDefaultValues } from "../utils/employeeForm.utils";

const statusOptions = EMPLOYEE_STATUSES.map((status) => ({
  label: status,
  value: status,
}));

const fieldClassName =
  "min-h-11 min-w-0 text-base sm:min-h-10 sm:text-sm";

const EmployeeForm = ({
  employee,
  onSubmit,
  onCancel,
  isSubmitting = false,
  serverError,
}) => {
  const isEditMode = Boolean(employee);

  const departments = [
    ...new Set([
      ...DEPARTMENTS,
      ...(employee?.department
        ? [employee.department]
        : []),
    ]),
  ];

  const departmentOptions = departments.map((department) => ({
    label: department,
    value: department,
  }));

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, dirtyFields },
  } = useForm({
    resolver: zodResolver(
      isEditMode
        ? updateEmployeeSchema
        : createEmployeeSchema
    ),
    defaultValues: getEmployeeDefaultValues(employee),
  });

  const handleFormSubmit = (data) => {
    if (!isEditMode) {
      return onSubmit(data);
    }

    const updatedFields = Object.fromEntries(
      Object.entries(data).filter(
        ([key]) => dirtyFields[key]
      )
    );

    if (Object.keys(updatedFields).length === 0) {
      return;
    }

    return onSubmit(updatedFields);
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      className="min-w-0 space-y-4 sm:space-y-5"
    >
      <fieldset
        disabled={isSubmitting}
        className="min-w-0 space-y-3 sm:space-y-4"
      >
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <Input
            label="Employee ID"
            placeholder="EMP10001"
            maxLength={30}
            disabled={isEditMode}
            error={errors.employeeId?.message}
            className={fieldClassName}
            {...register("employeeId")}
          />

          <Input
            label="Joining Date"
            type="date"
            disabled={isEditMode}
            error={errors.joiningDate?.message}
            className={fieldClassName}
            {...register("joiningDate")}
          />

          <Input
            label="First Name"
            placeholder="Enter first name"
            maxLength={50}
            error={errors.firstName?.message}
            className={fieldClassName}
            {...register("firstName")}
          />

          <Input
            label="Last Name"
            placeholder="Enter last name"
            maxLength={50}
            error={errors.lastName?.message}
            className={fieldClassName}
            {...register("lastName")}
          />
        </div>

        <Input
          label="Email Address"
          type="email"
          placeholder="employee@example.com"
          maxLength={254}
          disabled={isEditMode}
          error={errors.email?.message}
          className={fieldClassName}
          {...register("email")}
        />

        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          <Select
            label="Department"
            placeholder="Select department"
            options={departmentOptions}
            error={errors.department?.message}
            className={fieldClassName}
            {...register("department")}
          />

          <Input
            label="Designation"
            placeholder="Software Engineer"
            maxLength={100}
            error={errors.designation?.message}
            className={fieldClassName}
            {...register("designation")}
          />

          <Input
            label="Salary (₹)"
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            placeholder="Enter salary"
            error={errors.salary?.message}
            className={fieldClassName}
            {...register("salary", {
              valueAsNumber: true,
            })}
          />

          {isEditMode ? (
            <Select
              label="Status"
              options={statusOptions}
              placeholder=""
              error={errors.status?.message}
              className={fieldClassName}
              {...register("status")}
            />
          ) : (
            <Input
              label="Status"
              readOnly
              className={`${fieldClassName} bg-background cursor-not-allowed`}
              error={errors.status?.message}
              {...register("status")}
            />
          )}
        </div>

        {isEditMode ? (
          <p className="text-xs text-text-secondary">
            Employee ID, email and joining date cannot
            be modified.
          </p>
        ) : (
          <p className="text-xs text-text-secondary">
            New employees are automatically assigned
            Active status.
          </p>
        )}
      </fieldset>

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
          onClick={onCancel}
          disabled={isSubmitting}
          className="min-h-11 w-full justify-center sm:min-h-10 sm:w-auto"
        >
          Cancel
        </Button>

        <Button
          type="submit"
          isLoading={isSubmitting}
          disabled={
            isSubmitting || (isEditMode && !isDirty)
          }
          className="min-h-11 w-full justify-center sm:min-h-10 sm:w-auto"
        >
          {isEditMode ? "Save Changes" : "Add Employee"}
        </Button>
      </div>
    </form>
  );
};

export default EmployeeForm;