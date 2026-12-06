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

const employees = [
  {
    employeeId: "TEST001",
    firstName: "Rahul",
    lastName: "Sharma",
    email: "rahul@test.com",
    department: "Engineering",
    designation: "Software Engineer",
    salary: 60000,
    joiningDate: "2026-01-15",
    status: "Active",
  },
  {
    employeeId: "TEST002",
    firstName: "Amit",
    lastName: "Patil",
    email: "amit@test.com",
    department: "Engineering",
    designation: "Software Engineer",
    salary: 80000,
    joiningDate: "2026-02-15",
    status: "Inactive",
  },
  {
    employeeId: "TEST003",
    firstName: "Priya",
    lastName: "Shah",
    email: "priya@test.com",
    department: "HR",
    designation: "HR Executive",
    salary: 40000,
    joiningDate: "2026-03-15",
    status: "On Leave",
  },
];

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

const getDashboardStats = () => {
  return request(app)
    .get("/api/dashboard/stats")
    .set("Authorization", `Bearer ${token}`);
};

describe("Dashboard statistics API", () => {
  it("should return dashboard statistics", async () => {
    await Employee.insertMany(employees);

    const response = await getDashboardStats();

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.overview).toBeDefined();
    expect(
      response.body.data.departmentDistribution
    ).toBeDefined();
  });

  it("should calculate employee status counts", async () => {
    await Employee.insertMany(employees);

    const response = await getDashboardStats();

    expect(response.status).toBe(200);

    const overview = response.body.data.overview;

    expect(overview.totalEmployees).toBe(3);
    expect(overview.activeEmployees).toBe(1);
    expect(overview.inactiveEmployees).toBe(1);
    expect(overview.onLeaveEmployees).toBe(1);
  });

  it("should calculate total and average salary", async () => {
    await Employee.insertMany(employees);

    const response = await getDashboardStats();

    expect(response.status).toBe(200);

    const overview = response.body.data.overview;

    expect(overview.totalSalary).toBe(180000);
    expect(overview.averageSalary).toBe(60000);
  });

  it("should calculate department distribution", async () => {
    await Employee.insertMany(employees);

    const response = await getDashboardStats();

    expect(response.status).toBe(200);

    expect(
      response.body.data.departmentDistribution
    ).toEqual([
      {
        department: "Engineering",
        count: 2,
      },
      {
        department: "HR",
        count: 1,
      },
    ]);
  });

  it("should exclude soft-deleted employees", async () => {
    await Employee.insertMany(employees);

    await Employee.updateOne(
      { employeeId: "TEST002" },
      {
        isDeleted: true,
        deletedAt: new Date(),
      }
    );

    const response = await getDashboardStats();

    expect(response.status).toBe(200);

    expect(response.body.data.overview).toEqual({
      totalEmployees: 2,
      activeEmployees: 1,
      inactiveEmployees: 0,
      onLeaveEmployees: 1,
      totalSalary: 100000,
      averageSalary: 50000,
    });

    expect(
      response.body.data.departmentDistribution
    ).toEqual([
      { department: "Engineering", count: 1 },
      { department: "HR", count: 1 },
    ]);
  });

  it("should return zero statistics for an empty database", async () => {
    const response = await getDashboardStats();

    expect(response.status).toBe(200);

    expect(response.body.data.overview).toEqual({
      totalEmployees: 0,
      activeEmployees: 0,
      inactiveEmployees: 0,
      onLeaveEmployees: 0,
      totalSalary: 0,
      averageSalary: 0,
    });

    expect(
      response.body.data.departmentDistribution
    ).toEqual([]);
  });

  it("should reject unauthenticated requests", async () => {
    const response = await request(app)
      .get("/api/dashboard/stats");

    expect(response.status).toBe(401);
  });
});