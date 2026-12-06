import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse, delay } from "msw";

import DashboardPage from "../../pages/DashboardPage";

import DashboardStats from "../../features/dashboard/components/DashboardStats";
import DepartmentChart from "../../features/dashboard/components/DepartmentChart";
import EmployeeStatusChart from "../../features/dashboard/components/EmployeeStatusChart";
import SalaryStats from "../../features/dashboard/components/SalaryStats";

import { renderWithProviders } from "../test-utils";
import { server } from "../mocks/server";
import { API_URL, mockDashboard } from "../fixtures";

vi.mock("recharts", () => ({
  ResponsiveContainer: () => null,
  BarChart: () => null,
  Bar: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  PieChart: () => null,
  Pie: () => null,
  Cell: () => null,
}));

describe("DashboardPage", () => {
  it("loads dashboard statistics", async () => {
    renderWithProviders(<DashboardPage />);

    expect(
      await screen.findByText("Total Employees")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Active Employees")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Inactive Employees")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Total Salary")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Average Salary")
    ).toBeInTheDocument();
  });

  it("displays loading state", async () => {
    server.use(
      http.get(`${API_URL}/dashboard/stats`, async () => {
        await delay(150);

        return HttpResponse.json({
          success: true,
          data: mockDashboard,
        });
      })
    );

    renderWithProviders(<DashboardPage />);

    expect(
      screen.getByRole("status", {
        name: "Loading dashboard statistics",
      })
    ).toBeInTheDocument();

    expect(
      await screen.findByText("Total Employees")
    ).toBeInTheDocument();
  });

  it("displays API errors", async () => {
    server.use(
      http.get(`${API_URL}/dashboard/stats`, () => {
        return HttpResponse.json(
          { success: false },
          { status: 500 }
        );
      })
    );

    renderWithProviders(<DashboardPage />);

    expect(
      await screen.findByText(
        "Unable to load dashboard statistics."
      )
    ).toBeInTheDocument();
  });

  it("retries failed dashboard requests", async () => {
    server.use(
      http.get(`${API_URL}/dashboard/stats`, () => {
        return HttpResponse.json(
          { success: false },
          { status: 500 }
        );
      })
    );

    renderWithProviders(<DashboardPage />);

    const retryButton = await screen.findByRole(
      "button",
      { name: "Try Again" }
    );

    server.resetHandlers();

    await userEvent.click(retryButton);

    expect(
      await screen.findByText("Total Employees")
    ).toBeInTheDocument();
  });
});

describe("Dashboard components", () => {
  it("renders employee statistics", () => {
    renderWithProviders(
      <DashboardStats overview={mockDashboard.overview} />
    );

    expect(screen.getByText("120")).toBeInTheDocument();
    expect(screen.getByText("100")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("8")).toBeInTheDocument();
  });

  it("formats salary statistics in Indian currency", () => {
    renderWithProviders(
      <SalaryStats overview={mockDashboard.overview} />
    );

    expect(
      screen.getByText("₹60,00,000")
    ).toBeInTheDocument();

    expect(
      screen.getByText("₹50,000")
    ).toBeInTheDocument();
  });

  it("renders department chart heading", () => {
    renderWithProviders(
      <DepartmentChart
        data={mockDashboard.departmentDistribution}
      />
    );

    expect(
      screen.getByRole("heading", {
        name: "Department Distribution",
      })
    ).toBeInTheDocument();
  });

  it("handles empty department data", () => {
    renderWithProviders(
      <DepartmentChart data={[]} />
    );

    expect(
      screen.getByText("No department data available.")
    ).toBeInTheDocument();
  });

  it("renders employee status information", () => {
    renderWithProviders(
      <EmployeeStatusChart
        overview={mockDashboard.overview}
      />
    );

    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Inactive")).toBeInTheDocument();
    expect(screen.getByText("On Leave")).toBeInTheDocument();
    expect(screen.getByText("120")).toBeInTheDocument();
  });

  it("handles empty employee status data", () => {
    renderWithProviders(
      <EmployeeStatusChart
        overview={{
          totalEmployees: 0,
          activeEmployees: 0,
          inactiveEmployees: 0,
          onLeaveEmployees: 0,
        }}
      />
    );

    expect(
      screen.getByText("No employee data available.")
    ).toBeInTheDocument();
  });
});