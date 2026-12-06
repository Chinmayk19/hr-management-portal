import { z } from "zod";

const employeeFields = {
  employeeId: z.string().trim().min(1),
  firstName: z.string().trim().min(1),
  lastName: z.string().trim().min(1),
  email: z.email().trim().toLowerCase(),
  department: z.string().trim().min(1),
  designation: z.string().trim().min(1),
  salary: z.number().min(0),
  joiningDate: z.iso.date(),
  status: z.enum(["Active", "Inactive", "On Leave"]),
};

export const createEmployeeSchema = z.strictObject({
  ...employeeFields,
  status: z
    .literal("Active", {
      error: "New employees must have Active status",
    })
    .default("Active"),
});

export const updateEmployeeSchema = z
  .strictObject({
    firstName: employeeFields.firstName,
    lastName: employeeFields.lastName,
    department: employeeFields.department,
    designation: employeeFields.designation,
    salary: employeeFields.salary,
    status: employeeFields.status,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required for update",
  });