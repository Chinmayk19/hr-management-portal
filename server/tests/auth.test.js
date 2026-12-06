import { describe, it, expect, beforeAll, beforeEach } from "vitest";
import request from "supertest";
import bcrypt from "bcrypt";
import User from "../src/models/user.model.js";

let app;

const testUser = {
  name: "Test HR",
  email: "hr@test.com",
  password: "TestPassword123!",
};

beforeAll(async () => {
  const module = await import("../src/app.js");
  app = module.default;

  await User.init();
});

beforeEach(async () => {
  const hashedPassword = await bcrypt.hash(testUser.password, 12);

  await User.create({
    ...testUser,
    password: hashedPassword,
  });
});

describe("POST /api/auth/login", () => {
  it("should login with valid credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.token).toBeDefined();
    expect(response.body.data.user.email).toBe(testUser.email);
    expect(response.body.data.user.password).toBeUndefined();
  });

  it("should reject an incorrect password", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: "WrongPassword",
      });

    expect(response.status).toBe(401);
  });

  it("should reject an unregistered email", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "unknown@test.com",
        password: testUser.password,
      });

    expect(response.status).toBe(401);
  });

  it("should reject missing credentials", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({});

    expect(response.status).toBe(400);
  });

  it("should reject an inactive user", async () => {
    await User.updateOne(
      { email: testUser.email },
      { isActive: false }
    );

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    expect(response.status).toBe(401);
  });
});

describe("GET /api/auth/me", () => {
  it("should return the authenticated user", async () => {
    const loginResponse = await request(app)
      .post("/api/auth/login")
      .send({
        email: testUser.email,
        password: testUser.password,
      });

    expect(loginResponse.status).toBe(200);

    const token = loginResponse.body.data.token;

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data.email).toBe(testUser.email);
    expect(response.body.data.password).toBeUndefined();
  });

  it("should reject requests without a token", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.status).toBe(401);
  });

  it("should reject an invalid token", async () => {
    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
  });
});