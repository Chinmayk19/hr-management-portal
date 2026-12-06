import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import EmployeeTable from "../../features/employees/components/EmployeeTable";
import EmployeePagination from "../../features/employees/components/EmployeePagination";

import { mockEmployees } from "../fixtures";

const setViewportWidth = (width) => {
  window.matchMedia.mockImplementation((query) => {
    const minimumWidth = Number(
      query.match(/min-width:\s*(\d+)px/)?.[1] || 0
    );

    return {
      matches: width >= minimumWidth,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
  });
};

const renderEmployeeTable = (props = {}) => {
  return render(
    <EmployeeTable
      employees={mockEmployees}
      isLoading={false}
      sorting={[]}
      onSortingChange={vi.fn()}
      onView={vi.fn()}
      onEdit={vi.fn()}
      onDelete={vi.fn()}
      {...props}
    />
  );
};

describe("Responsive employee table", () => {
  it("renders employee cards on mobile", () => {
    setViewportWidth(390);

    renderEmployeeTable();

    expect(screen.getAllByRole("article")).toHaveLength(2);

    expect(
      screen.queryByRole("table")
    ).not.toBeInTheDocument();
  });

  it("renders employee cards on tablet", () => {
    setViewportWidth(768);

    renderEmployeeTable();

    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("renders a compact table at 1024px", () => {
    setViewportWidth(1024);

    renderEmployeeTable();

    expect(screen.getByRole("table")).toBeInTheDocument();

    expect(
      screen.getAllByRole("columnheader")
    ).toHaveLength(5);

    expect(
      screen.queryByRole("columnheader", { name: "Email" })
    ).not.toBeInTheDocument();
  });

  it("renders a full table at 1280px", () => {
    setViewportWidth(1280);

    renderEmployeeTable();

    expect(screen.getByRole("table")).toBeInTheDocument();

    expect(
      screen.getAllByRole("columnheader")
    ).toHaveLength(8);

    expect(
      screen.getByRole("columnheader", { name: "Email" })
    ).toBeInTheDocument();
  });

  it("displays mobile sorting controls", () => {
    setViewportWidth(390);

    renderEmployeeTable();

    expect(
      screen.getByLabelText("Sort by")
    ).toBeInTheDocument();
  });

  it("hides separate sorting controls on wide desktop", () => {
    setViewportWidth(1440);

    renderEmployeeTable();

    expect(
      screen.queryByLabelText("Sort by")
    ).not.toBeInTheDocument();
  });

  it("passes mobile sorting changes to the parent", async () => {
    setViewportWidth(390);

    const onSortingChange = vi.fn();

    renderEmployeeTable({ onSortingChange });

    await userEvent.selectOptions(
      screen.getByLabelText("Sort by"),
      "salary:desc"
    );

    expect(onSortingChange).toHaveBeenCalledWith([
      {
        id: "salary",
        desc: true,
      },
    ]);
  });

  it("passes the correct employee ID to View", async () => {
    setViewportWidth(390);

    const onView = vi.fn();

    renderEmployeeTable({ onView });

    await userEvent.click(
      screen.getByRole("button", {
        name: "View Rahul Sharma",
      })
    );

    expect(onView).toHaveBeenCalledWith(
      mockEmployees[0]._id
    );
  });

  it("passes the correct employee ID to Edit", async () => {
    setViewportWidth(390);

    const onEdit = vi.fn();

    renderEmployeeTable({ onEdit });

    await userEvent.click(
      screen.getByRole("button", {
        name: "Edit Rahul Sharma",
      })
    );

    expect(onEdit).toHaveBeenCalledWith(
      mockEmployees[0]._id
    );
  });

  it("passes the employee object to Delete", async () => {
    setViewportWidth(390);

    const onDelete = vi.fn();

    renderEmployeeTable({ onDelete });

    await userEvent.click(
      screen.getByRole("button", {
        name: "Delete Rahul Sharma",
      })
    );

    expect(onDelete).toHaveBeenCalledWith(
      mockEmployees[0]
    );
  });
});

describe("EmployeePagination", () => {
  const pagination = {
    currentPage: 1,
    totalPages: 5,
    totalEmployees: 50,
    limit: 10,
    hasNextPage: true,
    hasPreviousPage: false,
  };

  const renderPagination = (props = {}) => {
    const onPageChange = vi.fn();
    const onPageSizeChange = vi.fn();

    render(
      <EmployeePagination
        pagination={pagination}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
        isFetching={false}
        {...props}
      />
    );

    return {
      onPageChange,
      onPageSizeChange,
    };
  };

  it("displays the employee range", () => {
    renderPagination();

    expect(
      screen.getByText("Showing 1–10 of 50 employees")
    ).toBeInTheDocument();
  });

  it("disables previous navigation on the first page", () => {
    renderPagination();

    expect(
      screen.getByRole("button", { name: "Previous page" })
    ).toBeDisabled();

    expect(
      screen.getByRole("button", { name: "First page" })
    ).toBeDisabled();
  });

  it("navigates to the next page", async () => {
    const { onPageChange } = renderPagination();

    await userEvent.click(
      screen.getByRole("button", { name: "Next page" })
    );

    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it("navigates to the last page", async () => {
    const { onPageChange } = renderPagination();

    await userEvent.click(
      screen.getByRole("button", { name: "Last page" })
    );

    expect(onPageChange).toHaveBeenCalledWith(5);
  });

  it("passes numeric page sizes", async () => {
    const { onPageSizeChange } = renderPagination();

    await userEvent.selectOptions(
      screen.getByLabelText("Employees per page"),
      "100"
    );

    expect(onPageSizeChange).toHaveBeenCalledWith(100);
  });

  it("disables pagination while fetching", () => {
    renderPagination({ isFetching: true });

    screen.getAllByRole("button").forEach((button) => {
      expect(button).toBeDisabled();
    });

    expect(
      screen.getByLabelText("Employees per page")
    ).toBeDisabled();
  });
});