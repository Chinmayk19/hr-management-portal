import { describe, it, expect } from "vitest";

import { loginSchema } from "../../features/auth/schemas/login.schema";

describe("Login validation schema", () => {
  it("accepts valid credentials", () => {
    const result = loginSchema.safeParse({
      email: "hr@example.com",
      password: "test-password",
    });

    expect(result.success).toBe(true);
  });

  it("normalizes email addresses", () => {
    const result = loginSchema.parse({
      email: " HR@EXAMPLE.COM ",
      password: "test-password",
    });

    expect(result.email).toBe("hr@example.com");
  });

  it("rejects invalid email addresses", () => {
    expect(
      loginSchema.safeParse({
        email: "invalid-email",
        password: "test-password",
      }).success
    ).toBe(false);
  });

  it("rejects empty passwords", () => {
    expect(
      loginSchema.safeParse({
        email: "hr@example.com",
        password: "",
      }).success
    ).toBe(false);
  });
});