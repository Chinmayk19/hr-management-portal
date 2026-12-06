import { z } from "zod";
import { EMPLOYEE_STATUSES } from "../constants/employee.constants";

const editableFields = {
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name cannot exceed 50 characters"),

  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name cannot exceed 50 characters"),

  department: z
    .string()
    .trim()
    .min(1, "Department is required")
    .max(50, "Department cannot exceed 50 characters"),

  designation: z
    .string()
    .trim()
    .min(1, "Designation is required")
    .max(100, "Designation cannot exceed 100 characters"),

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
    .min(1, "Employee ID is required")
    .max(30, "Employee ID cannot exceed 30 characters"),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, "Email cannot exceed 254 characters")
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