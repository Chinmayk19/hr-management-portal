import { z } from "zod";

const employeeFields = {
  employeeId: z.string().trim().min(1).max(30),

  firstName: z.string().trim().min(1).max(50),

  lastName: z.string().trim().min(1).max(50),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254)
    .pipe(z.email()),

  department: z.string().trim().min(1).max(50),

  designation: z.string().trim().min(1).max(100),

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