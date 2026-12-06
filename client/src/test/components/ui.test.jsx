import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Modal from "../../components/ui/Modal";
import Badge from "../../components/ui/Badge";
import Card from "../../components/ui/Card";
import PageLoader from "../../components/ui/PageLoader";
import TruncatedText from "../../components/ui/TruncatedText";

describe("Button", () => {
  it("renders button text", () => {
    render(<Button>Save</Button>);

    expect(
      screen.getByRole("button", { name: "Save" })
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Save</Button>);

    await userEvent.click(
      screen.getByRole("button", { name: "Save" })
    );

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disables a loading button", () => {
    render(<Button isLoading>Saving</Button>);

    const button = screen.getByRole("button");

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("prevents clicks when disabled", async () => {
    const onClick = vi.fn();

    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>
    );

    await userEvent.click(screen.getByRole("button"));

    expect(onClick).not.toHaveBeenCalled();
  });

  it("supports submit button type", () => {
    render(<Button type="submit">Submit</Button>);

    expect(screen.getByRole("button")).toHaveAttribute(
      "type",
      "submit"
    );
  });

  it("supports custom classes", () => {
    render(<Button className="w-full">Save</Button>);

    expect(screen.getByRole("button")).toHaveClass("w-full");
  });
});

describe("Input", () => {
  it("associates its label with the input", () => {
    render(<Input label="First Name" />);

    expect(
      screen.getByLabelText("First Name")
    ).toBeInTheDocument();
  });

  it("accepts user input", async () => {
    render(<Input label="First Name" />);

    const input = screen.getByLabelText("First Name");

    await userEvent.type(input, "Rahul");

    expect(input).toHaveValue("Rahul");
  });

  it("displays accessible validation errors", () => {
    render(
      <Input
        label="Email"
        error="Invalid email address"
      />
    );

    const input = screen.getByLabelText("Email");

    expect(input).toHaveAttribute("aria-invalid", "true");

    expect(input).toHaveAccessibleDescription(
      "Invalid email address"
    );
  });

  it("supports disabled inputs", () => {
    render(<Input label="Employee ID" disabled />);

    expect(
      screen.getByLabelText("Employee ID")
    ).toBeDisabled();
  });

  it("renders a right icon", () => {
    render(
      <Input
        label="Password"
        rightIcon={<button>Show password</button>}
      />
    );

    expect(
      screen.getByRole("button", { name: "Show password" })
    ).toBeInTheDocument();
  });
});

describe("Select", () => {
  const options = [
    { label: "Engineering", value: "Engineering" },
    { label: "HR", value: "HR" },
  ];

  it("renders available options", () => {
    render(
      <Select label="Department" options={options} />
    );

    expect(
      screen.getByRole("option", { name: "Engineering" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("option", { name: "HR" })
    ).toBeInTheDocument();
  });

  it("supports option selection", async () => {
    render(
      <Select label="Department" options={options} />
    );

    const select = screen.getByLabelText("Department");

    await userEvent.selectOptions(select, "HR");

    expect(select).toHaveValue("HR");
  });

  it("displays validation errors", () => {
    render(
      <Select
        label="Department"
        options={options}
        error="Department is required"
      />
    );

    expect(
      screen.getByLabelText("Department")
    ).toHaveAccessibleDescription(
      "Department is required"
    );
  });
});

describe("Modal", () => {
  it("opens and renders its children", () => {
    render(
      <Modal
        isOpen
        title="Employee Details"
        onClose={vi.fn()}
      >
        Employee information
      </Modal>
    );

    expect(
      screen.getByRole("dialog", {
        name: "Employee Details",
      })
    ).toHaveAttribute("open");

    expect(
      screen.getByText("Employee information")
    ).toBeInTheDocument();
  });

  it("does not render children when closed", () => {
    render(
      <Modal
        isOpen={false}
        title="Employee Details"
        onClose={vi.fn()}
      >
        Employee information
      </Modal>
    );

    expect(
      screen.queryByText("Employee information")
    ).not.toBeInTheDocument();
  });

  it("calls onClose from the close button", async () => {
    const onClose = vi.fn();

    render(
      <Modal isOpen title="Details" onClose={onClose}>
        Content
      </Modal>
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Close modal" })
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("prevents closing while submitting", async () => {
    const onClose = vi.fn();

    render(
      <Modal
        isOpen
        isSubmitting
        title="Details"
        onClose={onClose}
      >
        Content
      </Modal>
    );

    const button = screen.getByRole("button", {
      name: "Close modal",
    });

    expect(button).toBeDisabled();

    await userEvent.click(button);

    expect(onClose).not.toHaveBeenCalled();
  });

  it("handles native dialog cancellation", () => {
    const onClose = vi.fn();

    render(
      <Modal isOpen title="Details" onClose={onClose}>
        Content
      </Modal>
    );

    fireEvent(
      screen.getByRole("dialog"),
      new Event("cancel", {
        bubbles: true,
        cancelable: true,
      })
    );

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("Other shared components", () => {
  it("renders badge content", () => {
    render(<Badge variant="success">Active</Badge>);

    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders card children", () => {
    render(<Card>Employee information</Card>);

    expect(
      screen.getByText("Employee information")
    ).toBeInTheDocument();
  });

  it("renders an accessible page loader", () => {
    render(<PageLoader />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading..."
    );
  });

  it("preserves full text in the title attribute", () => {
    render(
      <TruncatedText value="Software Development Engineer" />
    );

    expect(
      screen.getByText("Software Development Engineer")
    ).toHaveAttribute(
      "title",
      "Software Development Engineer"
    );
  });

  it("handles null values", () => {
    const { container } = render(
      <TruncatedText value={null} />
    );

    expect(container.firstChild).toHaveTextContent("");
    expect(container.firstChild).toHaveAttribute("title", "");
  });
});