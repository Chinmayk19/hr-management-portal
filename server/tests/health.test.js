import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";

let app;

beforeAll(async () => {
  const module = await import("../src/app.js");
  app = module.default;
});

describe("GET /api/health", () => {
  it("should return status 200", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
  });

  it("should return the correct response body", async () => {
    const response = await request(app).get("/api/health");

    expect(response.body).toEqual({
      success: true,
      message: "HR Management API is running",
    });
  });

  it("should return JSON content type", async () => {
    const response = await request(app).get("/api/health");

    expect(response.headers["content-type"]).toContain(
      "application/json"
    );
  });

  it("should be accessible without authentication", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});