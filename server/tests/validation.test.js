import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
} from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../src/models/user.model.js";
import Employee from "../src/models/employee.model.js";

let app;
let token;

const employeeData = {
  employeeId: "TEST001",
  firstName: "Rahul",
  lastName: "Sharma",
  email: "rahul@test.com",
  department: "Engineering",
  designation: "Software Engineer",
  salary: 65000,
  joiningDate: "2026-01-15",
  status: "Active",
};

beforeAll(async () => {
  const module = await import("../src/app.js");
  app = module.default;

  await Promise.all([User.init(), Employee.init()]);
});

beforeEach(async () => {
  const user = await User.create({
    name: "Test HR",
    email: "hr@test.com",
    password: "unused-test-password-hash",
  });

  token = jwt.sign(
    { userId: user._id.toString() },
    process.env.JWT_SECRET,
    {
      expiresIn: "1h",
      algorithm: "HS256",
    }
  );
});

const createEmployee = (data) => {
  return request(app)
    .post("/api/employees")
    .set("Authorization", `Bearer ${token}`)
    .send(data);
};

const getEmployees = (query) => {
  return request(app)
    .get("/api/employees")
    .set("Authorization", `Bearer ${token}`)
    .query(query);
};

describe("Employee creation validation", () => {
  it("should reject missing required fields", async () => {
    const response = await createEmployee({});

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  it("should reject an invalid email", async () => {
    const response = await createEmployee({
      ...employeeData,
      email: "invalid-email",
    });

    expect(response.status).toBe(400);
  });

  it("should reject a negative salary", async () => {
    const response = await createEmployee({
      ...employeeData,
      salary: -5000,
    });

    expect(response.status).toBe(400);
  });

  it("should reject an invalid status", async () => {
    const response = await createEmployee({
      ...employeeData,
      status: "Unknown",
    });

    expect(response.status).toBe(400);
  });

  it("should reject an invalid joining date", async () => {
    const response = await createEmployee({
      ...employeeData,
      joiningDate: "invalid-date",
    });

    expect(response.status).toBe(400);
  });

  it("should reject unsupported fields", async () => {
    const response = await createEmployee({
      ...employeeData,
      isDeleted: true,
    });

    expect(response.status).toBe(400);
  });

  it("should reject a duplicate employee ID", async () => {
    await Employee.create(employeeData);

    const response = await createEmployee({
      ...employeeData,
      email: "another@test.com",
    });

    expect(response.status).toBe(409);
  });

  it("should reject a duplicate email", async () => {
    await Employee.create(employeeData);

    const response = await createEmployee({
      ...employeeData,
      employeeId: "TEST002",
    });

    expect(response.status).toBe(409);
  });
});

describe("Employee update validation", () => {
  it("should reject an empty update body", async () => {
    const employee = await Employee.create(employeeData);

    const response = await request(app)
      .patch(`/api/employees/${employee._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({});

    expect(response.status).toBe(400);
  });

  it("should reject updating restricted fields", async () => {
    const employee = await Employee.create(employeeData);

    const response = await request(app)
      .patch(`/api/employees/${employee._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        employeeId: "TEST999",
      });

    expect(response.status).toBe(400);
  });
});

describe("Employee query validation", () => {
  it.each([
    { page: 0 },
    { page: -1 },
    { page: 1.5 },
    { limit: 0 },
    { limit: 101 },
    { status: "Unknown" },
    { department: " " },
    { sortBy: "unknownField" },
    { sortOrder: "invalid" },
    { search: " " },
    { search: "a".repeat(101) },
  ])("should reject invalid query %j", async (query) => {
    const response = await getEmployees(query);

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});

describe("API error handling", () => {
  it("should reject an invalid MongoDB ID", async () => {
    const response = await request(app)
      .get("/api/employees/invalid-id")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(400);
  });

  it("should return 404 for a nonexistent employee", async () => {
    const id = new mongoose.Types.ObjectId();

    const response = await request(app)
      .get(`/api/employees/${id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(404);
  });

  it("should return 404 for an unknown route", async () => {
    const response = await request(app)
      .get("/api/unknown");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  it("should reject malformed JSON", async () => {
    const response = await request(app)
      .post("/api/employees")
      .set("Authorization", `Bearer ${token}`)
      .set("Content-Type", "application/json")
      .send('{"firstName":');

    expect(response.status).toBe(400);
  });

  it("should reject an oversized request body", async () => {
    const response = await createEmployee({
      ...employeeData,
      firstName: "a".repeat(110 * 1024),
    });

    expect(response.status).toBe(413);
  });
});