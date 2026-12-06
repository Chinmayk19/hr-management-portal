import { describe, it, expect } from "vitest";

import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "../../features/employees/validation/employee.schema";

import { getEmployeeDefaultValues } from "../../features/employees/utils/employeeForm.utils";

import {
  validEmployeeForm,
  mockEmployee,
} from "../fixtures";

describe("Create employee schema", () => {
  it("accepts valid employee information", () => {
    expect(
      createEmployeeSchema.safeParse(validEmployeeForm).success
    ).toBe(true);
  });

  it("normalizes names and email addresses", () => {
    const result = createEmployeeSchema.parse({
      ...validEmployeeForm,
      firstName: " Amit ",
      email: " AMIT@EXAMPLE.COM ",
    });

    expect(result.firstName).toBe("Amit");
    expect(result.email).toBe("amit@example.com");
  });

  it.each([
    ["employeeId", ""],
    ["firstName", ""],
    ["lastName", ""],
    ["department", ""],
    ["designation", ""],
    ["email", "invalid-email"],
    ["salary", -100],
    ["salary", "50000"],
    ["salary", NaN],
    ["joiningDate", "invalid-date"],
    ["status", "Inactive"],
    ["status", "On Leave"],
    ["status", "Unknown"],
  ])("rejects invalid %s: %s", (field, value) => {
    const result = createEmployeeSchema.safeParse({
      ...validEmployeeForm,
      [field]: value,
    });

    expect(result.success).toBe(false);
  });

  it.each([
    ["employeeId", 31],
    ["firstName", 51],
    ["lastName", 51],
    ["department", 51],
    ["designation", 101],
  ])("rejects excessive %s length", (field, length) => {
    expect(
      createEmployeeSchema.safeParse({
        ...validEmployeeForm,
        [field]: "a".repeat(length),
      }).success
    ).toBe(false);
  });

  it("accepts zero salary", () => {
    expect(
      createEmployeeSchema.safeParse({
        ...validEmployeeForm,
        salary: 0,
      }).success
    ).toBe(true);
  });

  it("defaults new employees to Active status", () => {
    const result = createEmployeeSchema.parse({
      ...validEmployeeForm,
      status: undefined,
    });

    expect(result.status).toBe("Active");
  });
});

describe("Update employee schema", () => {
  it.each(["Active", "Inactive", "On Leave"])(
    "accepts %s status",
    (status) => {
      expect(
        updateEmployeeSchema.safeParse({
          ...validEmployeeForm,
          status,
        }).success
      ).toBe(true);
    }
  );

  it("rejects negative salary", () => {
    expect(
      updateEmployeeSchema.safeParse({
        ...validEmployeeForm,
        salary: -1,
      }).success
    ).toBe(false);
  });

  it("removes immutable fields from validated data", () => {
    const result = updateEmployeeSchema.parse(
      validEmployeeForm
    );

    expect(result).not.toHaveProperty("employeeId");
    expect(result).not.toHaveProperty("email");
    expect(result).not.toHaveProperty("joiningDate");
  });
});

describe("Employee form defaults", () => {
  it("returns empty create form values", () => {
    const defaults = getEmployeeDefaultValues();

    expect(defaults.firstName).toBe("");
    expect(defaults.salary).toBe("");
    expect(defaults.status).toBe("Active");
  });

  it("populates existing employee information", () => {
    const defaults = getEmployeeDefaultValues(mockEmployee);

    expect(defaults.firstName).toBe("Rahul");
    expect(defaults.salary).toBe(65000);
    expect(defaults.joiningDate).toBe("2025-06-15");
  });
});