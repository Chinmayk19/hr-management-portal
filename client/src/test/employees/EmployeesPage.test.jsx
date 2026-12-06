import { describe, it, expect } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";

import EmployeesPage from "../../pages/EmployeesPage";

import { renderWithProviders } from "../test-utils";
import { server } from "../mocks/server";

import {
  API_URL,
  mockEmployee,
  createEmployeeListResponse,
} from "../fixtures";

describe("EmployeesPage", () => {
  it("loads and displays employee records", async () => {
    renderWithProviders(<EmployeesPage />);

    expect(
      await screen.findByText("Rahul Sharma")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Priya Patil")
    ).toBeInTheDocument();
  });

  it("searches employees using debounced search", async () => {
    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Rahul Sharma");

    await userEvent.type(
      screen.getByRole("searchbox", {
        name: "Search employees",
      }),
      "Rahul"
    );

    await waitFor(() => {
      expect(
        screen.queryByText("Priya Patil")
      ).not.toBeInTheDocument();
    });

    expect(
      screen.getByText("Rahul Sharma")
    ).toBeInTheDocument();
  });

  it("filters employees by department", async () => {
    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Rahul Sharma");

    await userEvent.selectOptions(
      screen.getByLabelText("Filter by department"),
      "HR"
    );

    await waitFor(() => {
      expect(
        screen.queryByText("Rahul Sharma")
      ).not.toBeInTheDocument();
    });

    expect(
      screen.getByText("Priya Patil")
    ).toBeInTheDocument();
  });

  it("filters employees by status", async () => {
    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Rahul Sharma");

    await userEvent.selectOptions(
      screen.getByLabelText("Filter by status"),
      "Inactive"
    );

    await waitFor(() => {
      expect(
        screen.queryByText("Rahul Sharma")
      ).not.toBeInTheDocument();
    });

    expect(
      screen.getByText("Priya Patil")
    ).toBeInTheDocument();
  });

  it("sorts employees by salary", async () => {
    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Rahul Sharma");

    await userEvent.selectOptions(
      screen.getByLabelText("Sort by"),
      "salary:asc"
    );

    await waitFor(() => {
      const cards = screen.getAllByRole("article");

      expect(cards[0]).toHaveTextContent("Priya Patil");
      expect(cards[1]).toHaveTextContent("Rahul Sharma");
    });
  });

  it("resets search and filters", async () => {
    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Rahul Sharma");

    await userEvent.selectOptions(
      screen.getByLabelText("Filter by department"),
      "HR"
    );

    await waitFor(() => {
      expect(
        screen.queryByText("Rahul Sharma")
      ).not.toBeInTheDocument();
    });

    await userEvent.click(
      screen.getByRole("button", { name: "Reset" })
    );

    expect(
      await screen.findByText("Rahul Sharma")
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText("Filter by department")
    ).toHaveValue("");
  });

  it("displays an empty state when no employees match", async () => {
    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Rahul Sharma");

    await userEvent.type(
      screen.getByRole("searchbox"),
      "nonexistent-employee"
    );

    expect(
      await screen.findByText("No employees found.")
    ).toBeInTheDocument();
  });

  it("navigates to the next page", async () => {
    const employees = Array.from(
      { length: 12 },
      (_, index) => ({
        ...mockEmployee,
        _id: `employee-${index + 1}`,
        employeeId: `EMP${index + 1}`,
        firstName: `Employee${index + 1}`,
        lastName: "Test",
      })
    );

    server.use(
      http.get(`${API_URL}/employees`, ({ request }) => {
        const url = new URL(request.url);

        const page = Number(
          url.searchParams.get("page") || 1
        );

        const limit = Number(
          url.searchParams.get("limit") || 10
        );

        return HttpResponse.json(
          createEmployeeListResponse(
            employees,
            page,
            limit
          )
        );
      })
    );

    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Employee1 Test");

    const nextButton = screen.getByRole("button", {
      name: "Next page",
    });

    await waitFor(() => {
      expect(nextButton).toBeEnabled();
    });

    await userEvent.click(nextButton);

    expect(
      await screen.findByText("Employee11 Test")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Page 2 of 2")
    ).toBeInTheDocument();

    expect(nextButton).toBeDisabled();
  });

  it("changes the page size", async () => {
    let receivedLimit;

    server.use(
      http.get(`${API_URL}/employees`, ({ request }) => {
        receivedLimit = Number(
          new URL(request.url).searchParams.get("limit")
        );

        return HttpResponse.json(
          createEmployeeListResponse(
            [mockEmployee],
            1,
            receivedLimit
          )
        );
      })
    );

    renderWithProviders(<EmployeesPage />);

    await screen.findByText("Rahul Sharma");

    await userEvent.selectOptions(
      screen.getByLabelText("Employees per page"),
      "25"
    );

    await waitFor(() => {
      expect(receivedLimit).toBe(25);
    });
  });

  it("handles employee list request failures", async () => {
    server.use(
      http.get(`${API_URL}/employees`, () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Server error",
          },
          { status: 500 }
        );
      })
    );

    renderWithProviders(<EmployeesPage />);

    expect(
      await screen.findByText("Unable to load employees.")
    ).toBeInTheDocument();
  });

  it("retries failed employee requests", async () => {
    server.use(
      http.get(`${API_URL}/employees`, () => {
        return HttpResponse.json(
          { success: false },
          { status: 500 }
        );
      })
    );

    renderWithProviders(<EmployeesPage />);

    const retryButton = await screen.findByRole(
      "button",
      { name: "Try Again" }
    );

    server.resetHandlers();

    await userEvent.click(retryButton);

    expect(
      await screen.findByText("Rahul Sharma")
    ).toBeInTheDocument();
  });

  it("opens the add employee modal", async () => {
    renderWithProviders(<EmployeesPage />);

    await userEvent.click(
      screen.getByRole("button", { name: "Add Employee" })
    );

    expect(
      screen.getByRole("dialog", { name: "Add Employee" })
    ).toBeInTheDocument();
  });

  it("opens employee details from the employee card", async () => {
    renderWithProviders(<EmployeesPage />);

    await userEvent.click(
      await screen.findByRole("button", {
        name: "View Rahul Sharma",
      })
    );

    expect(
      screen.getByRole("dialog", {
        name: "Employee Details",
      })
    ).toBeInTheDocument();

    expect(
      await screen.findByText(mockEmployee.email)
    ).toBeInTheDocument();
  });
});