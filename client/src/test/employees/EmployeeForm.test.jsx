import { describe, it, expect, vi } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import EmployeeForm from "../../features/employees/components/EmployeeForm";

import {
  mockEmployee,
  validEmployeeForm,
} from "../fixtures";

const renderForm = (props = {}) => {
  const onSubmit = vi.fn();
  const onCancel = vi.fn();

  return {
    ...render(
      <EmployeeForm
        onSubmit={onSubmit}
        onCancel={onCancel}
        {...props}
      />
    ),
    onSubmit,
    onCancel,
  };
};

const fillEmployeeForm = async () => {
  const user = userEvent.setup();

  await user.type(
    screen.getByLabelText("Employee ID"),
    validEmployeeForm.employeeId
  );

  fireEvent.change(
    screen.getByLabelText("Joining Date"),
    {
      target: {
        value: validEmployeeForm.joiningDate,
      },
    }
  );

  await user.type(
    screen.getByLabelText("First Name"),
    validEmployeeForm.firstName
  );

  await user.type(
    screen.getByLabelText("Last Name"),
    validEmployeeForm.lastName
  );

  await user.type(
    screen.getByLabelText("Email Address"),
    validEmployeeForm.email
  );

  await user.selectOptions(
    screen.getByLabelText("Department"),
    validEmployeeForm.department
  );

  await user.type(
    screen.getByLabelText("Designation"),
    validEmployeeForm.designation
  );

  await user.type(
    screen.getByLabelText("Salary (₹)"),
    String(validEmployeeForm.salary)
  );
};

describe("EmployeeForm - create mode", () => {
  it("renders all required fields", () => {
    renderForm();

    const labels = [
      "Employee ID",
      "Joining Date",
      "First Name",
      "Last Name",
      "Email Address",
      "Department",
      "Designation",
      "Salary (₹)",
      "Status",
    ];

    labels.forEach((label) => {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    });
  });

  it("sets Active as the read-only default status", () => {
    renderForm();

    const status = screen.getByLabelText("Status");

    expect(status).toHaveValue("Active");
    expect(status).toHaveAttribute("readonly");
  });

  it("rejects an empty employee form", async () => {
    const { onSubmit } = renderForm();

    await userEvent.click(
      screen.getByRole("button", { name: "Add Employee" })
    );

    expect(
      await screen.findByText("Employee ID is required")
    ).toBeInTheDocument();

    expect(
      screen.getByText("First name is required")
    ).toBeInTheDocument();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("submits valid employee information", async () => {
    const { onSubmit } = renderForm();

    await fillEmployeeForm();

    await userEvent.click(
      screen.getByRole("button", { name: "Add Employee" })
    );

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        validEmployeeForm
      );
    });
  });

  it("calls onCancel when cancelled", async () => {
    const { onCancel } = renderForm();

    await userEvent.click(
      screen.getByRole("button", { name: "Cancel" })
    );

    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it("displays server errors", () => {
    renderForm({
      serverError: "Employee email already exists",
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Employee email already exists"
    );
  });

  it("disables controls while submitting", () => {
    renderForm({ isSubmitting: true });

    expect(
      screen.getByLabelText("First Name")
    ).toBeDisabled();

    expect(
      screen.getByRole("button", { name: "Add Employee" })
    ).toBeDisabled();

    expect(
      screen.getByRole("button", { name: "Cancel" })
    ).toBeDisabled();
  });
});

describe("EmployeeForm - edit mode", () => {
  it("populates existing employee details", () => {
    renderForm({ employee: mockEmployee });

    expect(
      screen.getByLabelText("First Name")
    ).toHaveValue("Rahul");

    expect(
      screen.getByLabelText("Salary (₹)")
    ).toHaveValue(65000);
  });

  it("disables immutable fields", () => {
    renderForm({ employee: mockEmployee });

    expect(
      screen.getByLabelText("Employee ID")
    ).toBeDisabled();

    expect(
      screen.getByLabelText("Email Address")
    ).toBeDisabled();

    expect(
      screen.getByLabelText("Joining Date")
    ).toBeDisabled();
  });

  it("disables save when no changes have been made", () => {
    renderForm({ employee: mockEmployee });

    expect(
      screen.getByRole("button", { name: "Save Changes" })
    ).toBeDisabled();
  });

  it("submits only modified fields", async () => {
    const { onSubmit } = renderForm({
      employee: mockEmployee,
    });

    const user = userEvent.setup();
    const salary = screen.getByLabelText("Salary (₹)");

    await user.clear(salary);
    await user.type(salary, "75000");

    await user.click(
      screen.getByRole("button", { name: "Save Changes" })
    );

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        salary: 75000,
      });
    });
  });

  it("allows status updates", async () => {
    const { onSubmit } = renderForm({
      employee: mockEmployee,
    });

    await userEvent.selectOptions(
      screen.getByLabelText("Status"),
      "On Leave"
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Save Changes" })
    );

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        status: "On Leave",
      });
    });
  });

  it("preserves existing custom departments", () => {
    renderForm({
      employee: {
        ...mockEmployee,
        department: "Research",
      },
    });

    expect(
      screen.getByLabelText("Department")
    ).toHaveValue("Research");
  });
});