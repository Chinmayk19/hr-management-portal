import { describe, it, expect, vi } from "vitest";
import {
  screen,
  within,
  waitFor,
  fireEvent,
} from "@testing-library/react";

import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { toast } from "sonner";

import AddEmployeeModal from "../../features/employees/components/AddEmployeeModal";
import EditEmployeeModal from "../../features/employees/components/EditEmployeeModal";
import ViewEmployeeModal from "../../features/employees/components/ViewEmployeeModal";
import DeleteEmployeeModal from "../../features/employees/components/DeleteEmployeeModal";

import { renderWithProviders } from "../test-utils";
import { server } from "../mocks/server";

import {
  API_URL,
  mockEmployee,
  validEmployeeForm,
} from "../fixtures";

vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}));

const fillCreateForm = async () => {
  const user = userEvent.setup();

  await user.type(
    screen.getByLabelText("Employee ID"),
    validEmployeeForm.employeeId
  );

  fireEvent.change(
    screen.getByLabelText("Joining Date"),
    {
      target: { value: validEmployeeForm.joiningDate },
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

describe("AddEmployeeModal", () => {
  it("opens the add employee form", () => {
    renderWithProviders(
      <AddEmployeeModal isOpen onClose={vi.fn()} />
    );

    expect(
      screen.getByRole("dialog", { name: "Add Employee" })
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("First Name")
    ).toBeInTheDocument();
  });

  it("creates an employee and closes the modal", async () => {
    const onClose = vi.fn();

    renderWithProviders(
      <AddEmployeeModal isOpen onClose={onClose} />
    );

    await fillCreateForm();

    await userEvent.click(
      screen.getByRole("button", { name: "Add Employee" })
    );

    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    expect(toast.success).toHaveBeenCalledWith(
      "Employee added successfully"
    );
  });

  it("displays duplicate employee errors", async () => {
    server.use(
      http.post(`${API_URL}/employees`, () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Employee email already exists",
          },
          { status: 409 }
        );
      })
    );

    const onClose = vi.fn();

    renderWithProviders(
      <AddEmployeeModal isOpen onClose={onClose} />
    );

    await fillCreateForm();

    await userEvent.click(
      screen.getByRole("button", { name: "Add Employee" })
    );

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent("Employee email already exists");

    expect(onClose).not.toHaveBeenCalled();
  });
});

describe("ViewEmployeeModal", () => {
  it("loads and displays employee information", async () => {
    renderWithProviders(
      <ViewEmployeeModal
        employeeId={mockEmployee._id}
        onClose={vi.fn()}
      />
    );

    expect(
      await screen.findByText("Rahul Sharma")
    ).toBeInTheDocument();

    expect(
      screen.getByText(mockEmployee.email)
    ).toBeInTheDocument();

    expect(
      screen.getByText("Engineering")
    ).toBeInTheDocument();
  });

  it("handles failed employee detail requests", async () => {
    renderWithProviders(
      <ViewEmployeeModal
        employeeId="missing-employee"
        onClose={vi.fn()}
      />
    );

    expect(
      await screen.findByText(
        "Unable to load employee details."
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Try Again" })
    ).toBeInTheDocument();
  });
});

describe("EditEmployeeModal", () => {
  it("loads employee information and saves changes", async () => {
    const onClose = vi.fn();

    let requestBody;

    server.use(
      http.patch(
        `${API_URL}/employees/${mockEmployee._id}`,
        async ({ request }) => {
          requestBody = await request.json();

          return HttpResponse.json({
            success: true,
            data: {
              ...mockEmployee,
              ...requestBody,
            },
          });
        }
      )
    );

    renderWithProviders(
      <EditEmployeeModal
        employeeId={mockEmployee._id}
        onClose={onClose}
      />
    );

    const salary = await screen.findByLabelText("Salary (₹)");

    const user = userEvent.setup();

    await user.clear(salary);
    await user.type(salary, "90000");

    await user.click(
      screen.getByRole("button", { name: "Save Changes" })
    );

    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    expect(requestBody).toEqual({
      salary: 90000,
    });

    expect(toast.success).toHaveBeenCalledWith(
      "Employee updated successfully"
    );
  });
});

describe("DeleteEmployeeModal", () => {
  it("cancels employee deletion", async () => {
    const onClose = vi.fn();

    renderWithProviders(
      <DeleteEmployeeModal
        employee={mockEmployee}
        onClose={onClose}
      />
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Cancel" })
    );

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(toast.success).not.toHaveBeenCalled();
  });

  it("deletes an employee and provides Undo", async () => {
    const onClose = vi.fn();

    renderWithProviders(
      <DeleteEmployeeModal
        employee={mockEmployee}
        onClose={onClose}
      />
    );

    const dialog = screen.getByRole("dialog", {
      name: "Delete Employee",
    });

    await userEvent.click(
      within(dialog).getByRole("button", {
        name: "Delete Employee",
      })
    );

    await waitFor(() => {
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    expect(toast.success).toHaveBeenCalledWith(
      "Rahul Sharma deleted successfully",
      expect.objectContaining({
        duration: 10000,
        action: expect.objectContaining({
          label: "Undo",
          onClick: expect.any(Function),
        }),
      })
    );
  });

  it("restores an employee using the Undo action", async () => {
    renderWithProviders(
      <DeleteEmployeeModal
        employee={mockEmployee}
        onClose={vi.fn()}
      />
    );

    await userEvent.click(
      screen.getByRole("button", {
        name: "Delete Employee",
      })
    );

    await waitFor(() => {
      expect(toast.success).toHaveBeenCalled();
    });

    const undoAction = toast.success.mock.calls[0][1].action;

    await undoAction.onClick();

    expect(toast.success).toHaveBeenCalledWith(
      "Employee restored successfully"
    );
  });

  it("displays deletion errors", async () => {
    server.use(
      http.delete(`${API_URL}/employees/:id`, () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Unable to delete employee",
          },
          { status: 500 }
        );
      })
    );

    renderWithProviders(
      <DeleteEmployeeModal
        employee={mockEmployee}
        onClose={vi.fn()}
      />
    );

    await userEvent.click(
      screen.getByRole("button", {
        name: "Delete Employee",
      })
    );

    expect(
      await screen.findByRole("alert")
    ).toHaveTextContent("Unable to delete employee");
  });
});