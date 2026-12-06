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
    salary: 65000,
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
    salary: 85000,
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
    salary: 55000,
    joiningDate: "2026-03-15",
    status: "Active",
  },
  {
    employeeId: "TEST004",
    firstName: "Sneha",
    lastName: "Kulkarni",
    email: "sneha@test.com",
    department: "Finance",
    designation: "Accountant",
    salary: 45000,
    joiningDate: "2026-04-15",
    status: "On Leave",
  },
  {
    employeeId: "TEST005",
    firstName: "Rohit",
    lastName: "Sharma",
    email: "rohit@test.com",
    department: "Engineering",
    designation: "Software Engineer",
    salary: 75000,
    joiningDate: "2026-05-15",
    status: "Active",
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

  await Employee.insertMany(employees);
});

const getEmployees = (query = {}) => {
  return request(app)
    .get("/api/employees")
    .set("Authorization", `Bearer ${token}`)
    .query(query);
};

describe("Employee pagination", () => {
  it("should return the first page", async () => {
    const response = await getEmployees({
      page: 1,
      limit: 2,
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);

    expect(response.body.pagination).toEqual({
      currentPage: 1,
      totalPages: 3,
      totalEmployees: 5,
      limit: 2,
      hasNextPage: true,
      hasPreviousPage: false,
    });
  });

  it("should return the last page", async () => {
    const response = await getEmployees({
      page: 3,
      limit: 2,
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.pagination.hasNextPage).toBe(false);
    expect(response.body.pagination.hasPreviousPage).toBe(true);
  });

  it("should return empty data for a page beyond total pages", async () => {
    const response = await getEmployees({
      page: 10,
      limit: 2,
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(0);
  });
});

describe("Employee filtering", () => {
  it("should filter employees by department", async () => {
    const response = await getEmployees({
      department: "Engineering",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(3);

    expect(
      response.body.data.every(
        (employee) => employee.department === "Engineering"
      )
    ).toBe(true);
  });

  it("should filter employees by status", async () => {
    const response = await getEmployees({
      status: "Active",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(3);

    expect(
      response.body.data.every(
        (employee) => employee.status === "Active"
      )
    ).toBe(true);
  });

  it("should combine department and status filters", async () => {
    const response = await getEmployees({
      department: "Engineering",
      status: "Active",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);

    expect(
      response.body.data.every(
        (employee) =>
          employee.department === "Engineering" &&
          employee.status === "Active"
      )
    ).toBe(true);
  });
});

describe("Employee searching", () => {
  it("should search employees by name", async () => {
    const response = await getEmployees({
      search: "Sharma",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
  });

  it("should perform case-insensitive searching", async () => {
    const response = await getEmployees({
      search: "RAHUL",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].firstName).toBe("Rahul");
  });

  it("should search employees by email", async () => {
    const response = await getEmployees({
      search: "amit@test.com",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].employeeId).toBe("TEST002");
  });

  it("should search employees by employee ID", async () => {
    const response = await getEmployees({
      search: "TEST005",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].firstName).toBe("Rohit");
  });

  it("should return empty data when no employee matches", async () => {
    const response = await getEmployees({
      search: "UnknownEmployee",
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(0);
  });
});

describe("Employee sorting", () => {
  it("should sort salary in ascending order", async () => {
    const response = await getEmployees({
      sortBy: "salary",
      sortOrder: "asc",
    });

    expect(response.status).toBe(200);

    const salaries = response.body.data.map(
      (employee) => employee.salary
    );

    expect(salaries).toEqual([
      45000, 55000, 65000, 75000, 85000,
    ]);
  });

  it("should sort salary in descending order", async () => {
    const response = await getEmployees({
      sortBy: "salary",
      sortOrder: "desc",
    });

    expect(response.status).toBe(200);

    const salaries = response.body.data.map(
      (employee) => employee.salary
    );

    expect(salaries).toEqual([
      85000, 75000, 65000, 55000, 45000,
    ]);
  });

  it("should combine filtering, sorting and pagination", async () => {
    const response = await getEmployees({
      department: "Engineering",
      sortBy: "salary",
      sortOrder: "desc",
      page: 1,
      limit: 2,
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
    expect(response.body.pagination.totalEmployees).toBe(3);

    const salaries = response.body.data.map(
      (employee) => employee.salary
    );

    expect(salaries).toEqual([85000, 75000]);
  });
});