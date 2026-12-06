import { z } from "zod";
import { EMPLOYEE_STATUSES } from "../constants/employee.constants";

const editableFields = {
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required"),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required"),

  department: z
    .string()
    .trim()
    .min(1, "Department is required"),

  designation: z
    .string()
    .trim()
    .min(1, "Designation is required"),

  salary: z
    .number({ error: "Enter a valid salary" })
    .min(0, "Salary cannot be negative"),

  status: z.enum(EMPLOYEE_STATUSES, {
    error: "Select a valid status",
  }),
};

export const createEmployeeSchema = z.object({
  employeeId: z
    .string()
    .trim()
    .min(1, "Employee ID is required"),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Enter a valid email address")),

  joiningDate: z.iso.date({
    error: "Select a valid joining date",
  }),

  ...editableFields,

  status: z
    .literal("Active", {
      error: "New employees must have Active status",
    })
    .default("Active"),
});

export const updateEmployeeSchema = z.object(editableFields);