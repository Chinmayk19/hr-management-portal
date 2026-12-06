import { describe, it, expect } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import AuthProvider from "../../features/auth/context/AuthProvider";
import { useAuth } from "../../features/auth/hooks/useAuth";

import LoginForm from "../../features/auth/components/LoginForm";
import ProtectedRoute from "../../routes/ProtectedRoute";
import PublicRoute from "../../routes/PublicRoute";

import {
  getToken,
  setToken,
} from "../../features/auth/utils/token";

import { renderWithProviders } from "../test-utils";
import { mockToken, mockUser } from "../fixtures";

const AuthenticatedContent = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>{user?.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

const TestRoutes = () => (
  <AuthProvider>
    <Toaster />

    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginForm />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={<AuthenticatedContent />}
        />
      </Route>
    </Routes>
  </AuthProvider>
);

const fillLoginForm = async (
  password = "test-password"
) => {
  const user = userEvent.setup();

  await user.type(
    screen.getByLabelText("Email address"),
    mockUser.email
  );

  await user.type(
    screen.getByLabelText("Password", { exact: true }),
    password
  );

  await user.click(
    screen.getByRole("button", { name: "Sign in" })
  );
};

describe("Authentication", () => {
  it("redirects unauthenticated users to login", async () => {
    renderWithProviders(<TestRoutes />, {
      route: "/dashboard",
    });

    expect(
      await screen.findByRole("button", { name: "Sign in" })
    ).toBeInTheDocument();
  });

  it("logs in with valid credentials", async () => {
    renderWithProviders(<TestRoutes />, {
      route: "/login",
    });

    await screen.findByRole("button", { name: "Sign in" });

    await fillLoginForm();

    expect(
      await screen.findByRole("heading", { name: "Dashboard" })
    ).toBeInTheDocument();

    expect(screen.getByText(mockUser.name)).toBeInTheDocument();
    expect(getToken()).toBe(mockToken);
  });

  it("rejects invalid credentials", async () => {
    renderWithProviders(<TestRoutes />, {
      route: "/login",
    });

    await screen.findByRole("button", { name: "Sign in" });

    await fillLoginForm("incorrect-password");

    expect(
      await screen.findByText("Invalid credentials")
    ).toBeInTheDocument();

    expect(getToken()).toBeNull();
  });

  it("validates an empty login form", async () => {
    renderWithProviders(<TestRoutes />, {
      route: "/login",
    });

    await userEvent.click(
      await screen.findByRole("button", { name: "Sign in" })
    );

    expect(
      await screen.findByText("Enter a valid email address")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Password is required")
    ).toBeInTheDocument();
  });

  it("restores an existing authenticated session", async () => {
    setToken(mockToken);

    renderWithProviders(<TestRoutes />, {
      route: "/dashboard",
    });

    expect(
      await screen.findByText(mockUser.name)
    ).toBeInTheDocument();
  });

  it("removes an invalid session token", async () => {
    setToken("invalid-token");

    renderWithProviders(<TestRoutes />, {
      route: "/dashboard",
    });

    expect(
      await screen.findByRole("button", { name: "Sign in" })
    ).toBeInTheDocument();

    expect(getToken()).toBeNull();
  });

  it("redirects authenticated users away from login", async () => {
    setToken(mockToken);

    renderWithProviders(<TestRoutes />, {
      route: "/login",
    });

    expect(
      await screen.findByRole("heading", { name: "Dashboard" })
    ).toBeInTheDocument();
  });

  it("logs out and clears cached query data", async () => {
    setToken(mockToken);

    const { queryClient } = renderWithProviders(
      <TestRoutes />,
      { route: "/dashboard" }
    );

    const logoutButton = await screen.findByRole(
      "button",
      { name: "Logout" }
    );

    queryClient.setQueryData(["private-data"], {
      confidential: true,
    });

    await userEvent.click(logoutButton);

    await waitFor(() => {
      expect(getToken()).toBeNull();

      expect(
        queryClient.getQueryData(["private-data"])
      ).toBeUndefined();
    });

    expect(
      await screen.findByRole("button", { name: "Sign in" })
    ).toBeInTheDocument();
  });

  it("toggles password visibility", async () => {
    renderWithProviders(<TestRoutes />, {
      route: "/login",
    });

    const password = await screen.findByLabelText(
      "Password",
      { exact: true }
    );

    expect(password).toHaveAttribute("type", "password");

    await userEvent.click(
      screen.getByRole("button", { name: "Show password" })
    );

    expect(password).toHaveAttribute("type", "text");

    await userEvent.click(
      screen.getByRole("button", { name: "Hide password" })
    );

    expect(password).toHaveAttribute("type", "password");
  });
});