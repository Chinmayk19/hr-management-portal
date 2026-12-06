import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { http, HttpResponse } from "msw";

import { renderWithProviders } from "./test-utils";
import { server } from "./mocks/server";

describe("Frontend testing environment", () => {
  it("renders a React component", () => {
    renderWithProviders(
      <h1>HR Management Portal</h1>
    );

    expect(
      screen.getByRole("heading", {
        name: "HR Management Portal",
      })
    ).toBeInTheDocument();
  });

  it("supports matchMedia", () => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1024px)"
    );

    expect(mediaQuery.matches).toBe(false);

    expect(
      mediaQuery.addEventListener
    ).toBeDefined();
  });

  it("supports ResizeObserver", () => {
    const observer = new ResizeObserver(() => {});

    expect(observer.observe).toBeDefined();
    expect(observer.disconnect).toBeDefined();
  });

  it("intercepts API requests using MSW", async () => {
    server.use(
      http.get(
        "http://localhost:5000/api/health",
        () => {
          return HttpResponse.json({
            success: true,
            message: "Mock API is running",
          });
        }
      )
    );

    const response = await fetch(
      "http://localhost:5000/api/health"
    );

    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.success).toBe(true);
    expect(data.message).toBe("Mock API is running");
  });
});