import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import DataTable from "../../components/ui/DataTable";

const columns = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "salary",
    header: "Salary",
  },
];

const data = [
  { id: "1", name: "Rahul", salary: 65000 },
  { id: "2", name: "Priya", salary: 45000 },
];

describe("DataTable", () => {
  it("renders column headers", () => {
    render(<DataTable data={data} columns={columns} />);

    expect(
      screen.getByRole("columnheader", { name: "Name" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("columnheader", { name: "Salary" })
    ).toBeInTheDocument();
  });

  it("renders employee rows", () => {
    render(<DataTable data={data} columns={columns} />);

    expect(screen.getByText("Rahul")).toBeInTheDocument();
    expect(screen.getByText("Priya")).toBeInTheDocument();

    expect(screen.getAllByRole("row")).toHaveLength(3);
  });

  it("renders the empty state", () => {
    render(
      <DataTable
        data={[]}
        columns={columns}
        emptyMessage="No employees found."
      />
    );

    expect(
      screen.getByText("No employees found.")
    ).toBeInTheDocument();
  });

  it("renders loading skeleton rows", () => {
    render(
      <DataTable
        data={[]}
        columns={columns}
        isLoading
      />
    );

    expect(screen.getAllByRole("row")).toHaveLength(11);
  });

  it("triggers server-side sorting callback", async () => {
    const onSortingChange = vi.fn();

    render(
      <DataTable
        data={data}
        columns={columns}
        sorting={[]}
        onSortingChange={onSortingChange}
      />
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Name" })
    );

    expect(onSortingChange).toHaveBeenCalledTimes(1);
  });

  it("exposes the current sorting direction", () => {
    render(
      <DataTable
        data={data}
        columns={columns}
        sorting={[{ id: "salary", desc: true }]}
        onSortingChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole("columnheader", { name: "Salary" })
    ).toHaveAttribute("aria-sort", "descending");
  });
});