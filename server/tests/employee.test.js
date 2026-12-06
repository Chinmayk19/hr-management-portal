import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
} from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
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

describe("Employee CRUD API", () => {
  it("should create an employee", async () => {
    const response = await request(app)
      .post("/api/employees")
      .set("Authorization", `Bearer ${token}`)
      .send(employeeData);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.employeeId).toBe("TEST001");

    const employee = await Employee.findOne({
      employeeId: "TEST001",
    });

    expect(employee).not.toBeNull();
  });

  it("should fetch all employees", async () => {
    await Employee.create(employeeData);

    const response = await request(app)
      .get("/api/employees")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.pagination.totalEmployees).toBe(1);
  });

  it("should fetch an employee by ID", async () => {
    const employee = await Employee.create(employeeData);

    const response = await request(app)
      .get(`/api/employees/${employee._id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data.employeeId).toBe("TEST001");
  });

  it("should update an employee", async () => {
    const employee = await Employee.create(employeeData);

    const response = await request(app)
      .patch(`/api/employees/${employee._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        salary: 75000,
        designation: "Senior Software Engineer",
      });

    expect(response.status).toBe(200);
    expect(response.body.data.salary).toBe(75000);
    expect(response.body.data.designation).toBe(
      "Senior Software Engineer"
    );

    const updatedEmployee = await Employee.findById(
      employee._id
    );

    expect(updatedEmployee.salary).toBe(75000);
  });

  it("should soft delete an employee", async () => {
    const employee = await Employee.create(employeeData);

    const response = await request(app)
      .delete(`/api/employees/${employee._id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);

    const deletedEmployee = await Employee.findById(
      employee._id
    );

    expect(deletedEmployee.isDeleted).toBe(true);
    expect(deletedEmployee.deletedAt).not.toBeNull();
  });

  it("should exclude soft-deleted employees", async () => {
    await Employee.create({
      ...employeeData,
      isDeleted: true,
      deletedAt: new Date(),
    });

    const response = await request(app)
      .get("/api/employees")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(0);
    expect(response.body.pagination.totalEmployees).toBe(0);
  });

  it("should restore a soft-deleted employee", async () => {
    const employee = await Employee.create({
      ...employeeData,
      isDeleted: true,
      deletedAt: new Date(),
    });

    const response = await request(app)
      .patch(`/api/employees/${employee._id}/restore`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.data.isDeleted).toBe(false);
    expect(response.body.data.deletedAt).toBeNull();

    const restoredEmployee = await Employee.findById(
      employee._id
    );

    expect(restoredEmployee.isDeleted).toBe(false);
  });

  it("should reject unauthenticated requests", async () => {
    const response = await request(app)
      .get("/api/employees");

    expect(response.status).toBe(401);
  });
});