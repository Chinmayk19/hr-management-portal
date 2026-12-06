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
let redisClient;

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

  const redis = await import("../src/config/redis.js");
  redisClient = redis.redisClient;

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

const get = (path) => {
  return request(app)
    .get(path)
    .set("Authorization", `Bearer ${token}`);
};

describe("Redis caching", () => {
  it("should return MISS for the first employee list request", async () => {
    await Employee.create(employeeData);

    const response = await get("/api/employees");

    expect(response.status).toBe(200);
    expect(response.headers["x-cache"]).toBe("MISS");
  });

  it("should return HIT for repeated employee list requests", async () => {
    await Employee.create(employeeData);

    const first = await get("/api/employees");
    const second = await get("/api/employees");

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);

    expect(first.headers["x-cache"]).toBe("MISS");
    expect(second.headers["x-cache"]).toBe("HIT");

    expect(second.body).toEqual(first.body);
  });

  it("should cache employee details", async () => {
    const employee = await Employee.create(employeeData);

    const first = await get(
      `/api/employees/${employee._id}`
    );

    const second = await get(
      `/api/employees/${employee._id}`
    );

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);

    expect(first.headers["x-cache"]).toBe("MISS");
    expect(second.headers["x-cache"]).toBe("HIT");

    expect(second.body).toEqual(first.body);
  });

  it("should cache dashboard statistics", async () => {
    await Employee.create(employeeData);

    const first = await get("/api/dashboard/stats");
    const second = await get("/api/dashboard/stats");

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);

    expect(first.headers["x-cache"]).toBe("MISS");
    expect(second.headers["x-cache"]).toBe("HIT");

    expect(second.body).toEqual(first.body);
  });

  it("should maintain separate cache entries for different queries", async () => {
    await Employee.create(employeeData);

    const first = await get(
      "/api/employees?department=Engineering"
    );

    const second = await get(
      "/api/employees?department=HR"
    );

    const third = await get(
      "/api/employees?department=Engineering"
    );

    expect(first.status).toBe(200);
    expect(second.status).toBe(200);
    expect(third.status).toBe(200);

    expect(first.headers["x-cache"]).toBe("MISS");
    expect(second.headers["x-cache"]).toBe("MISS");
    expect(third.headers["x-cache"]).toBe("HIT");

    expect(first.body.data).toHaveLength(1);
    expect(second.body.data).toHaveLength(0);
  });

  it("should set a valid cache TTL", async () => {
    const response = await get("/api/dashboard/stats");

    expect(response.status).toBe(200);

    const ttl = await redisClient.ttl(
      "employees:dashboard:stats"
    );

    expect(ttl).toBeGreaterThan(0);
    expect(ttl).toBeLessThanOrEqual(60);
  });
});

describe("Redis cache invalidation", () => {
  it("should invalidate list cache after employee creation", async () => {
    const first = await get("/api/employees");

    expect(first.status).toBe(200);
    expect(first.body.data).toHaveLength(0);

    const created = await request(app)
      .post("/api/employees")
      .set("Authorization", `Bearer ${token}`)
      .send(employeeData);

    expect(created.status).toBe(201);

    const second = await get("/api/employees");

    expect(second.status).toBe(200);
    expect(second.headers["x-cache"]).toBe("MISS");
    expect(second.body.data).toHaveLength(1);
  });

  it("should invalidate detail cache after employee update", async () => {
    const employee = await Employee.create(employeeData);

    const path = `/api/employees/${employee._id}`;

    const first = await get(path);

    expect(first.status).toBe(200);
    expect(first.body.data.salary).toBe(65000);

    const updated = await request(app)
      .patch(path)
      .set("Authorization", `Bearer ${token}`)
      .send({ salary: 85000 });

    expect(updated.status).toBe(200);

    const second = await get(path);

    expect(second.status).toBe(200);
    expect(second.headers["x-cache"]).toBe("MISS");
    expect(second.body.data.salary).toBe(85000);
  });

  it("should invalidate cache after employee deletion", async () => {
    const employee = await Employee.create(employeeData);

    const path = `/api/employees/${employee._id}`;

    expect((await get(path)).status).toBe(200);
    expect((await get("/api/employees")).status).toBe(200);

    const deleted = await request(app)
      .delete(path)
      .set("Authorization", `Bearer ${token}`);

    expect(deleted.status).toBe(200);

    const detail = await get(path);
    const list = await get("/api/employees");

    expect(detail.status).toBe(404);

    expect(list.status).toBe(200);
    expect(list.headers["x-cache"]).toBe("MISS");
    expect(list.body.data).toHaveLength(0);
  });

  it("should invalidate cache after employee restoration", async () => {
    const employee = await Employee.create({
      ...employeeData,
      isDeleted: true,
      deletedAt: new Date(),
    });

    const first = await get("/api/employees");

    expect(first.status).toBe(200);
    expect(first.body.data).toHaveLength(0);

    const restored = await request(app)
      .patch(`/api/employees/${employee._id}/restore`)
      .set("Authorization", `Bearer ${token}`);

    expect(restored.status).toBe(200);

    const second = await get("/api/employees");

    expect(second.status).toBe(200);
    expect(second.headers["x-cache"]).toBe("MISS");
    expect(second.body.data).toHaveLength(1);
  });

  it("should invalidate dashboard cache after employee update", async () => {
    const employee = await Employee.create(employeeData);

    const first = await get("/api/dashboard/stats");

    expect(first.status).toBe(200);
    expect(first.body.data.overview.totalSalary).toBe(65000);

    const updated = await request(app)
      .patch(`/api/employees/${employee._id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ salary: 90000 });

    expect(updated.status).toBe(200);

    const second = await get("/api/dashboard/stats");

    expect(second.status).toBe(200);
    expect(second.headers["x-cache"]).toBe("MISS");
    expect(second.body.data.overview.totalSalary).toBe(90000);
  });
});