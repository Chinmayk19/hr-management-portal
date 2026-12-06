import { describe, it, expect } from "vitest";
import { http, HttpResponse } from "msw";

import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  restoreEmployee,
} from "../../features/employees/api/employees.api";

import { setToken } from "../../features/auth/utils/token";

import { server } from "../mocks/server";

import {
  API_URL,
  mockEmployee,
  mockToken,
  validEmployeeForm,
  createEmployeeListResponse,
} from "../fixtures";

describe("Employee API", () => {
  it("fetches employee records and pagination", async () => {
    const result = await getEmployees({
      page: 1,
      limit: 10,
    });

    expect(result.success).toBe(true);
    expect(result.data).toHaveLength(2);
    expect(result.pagination.totalEmployees).toBe(2);
  });

  it("passes query parameters correctly", async () => {
    let receivedParams;

    server.use(
      http.get(`${API_URL}/employees`, ({ request }) => {
        receivedParams = Object.fromEntries(
          new URL(request.url).searchParams
        );

        return HttpResponse.json(
          createEmployeeListResponse()
        );
      })
    );

    await getEmployees({
      page: 2,
      limit: 25,
      search: "Rahul",
      department: "Engineering",
      status: "Active",
      sortBy: "salary",
      sortOrder: "desc",
    });

    expect(receivedParams).toEqual({
      page: "2",
      limit: "25",
      search: "Rahul",
      department: "Engineering",
      status: "Active",
      sortBy: "salary",
      sortOrder: "desc",
    });
  });

  it("includes the authorization token", async () => {
    setToken(mockToken);

    let authorization;

    server.use(
      http.get(`${API_URL}/employees`, ({ request }) => {
        authorization = request.headers.get("Authorization");

        return HttpResponse.json(
          createEmployeeListResponse()
        );
      })
    );

    await getEmployees({ page: 1, limit: 10 });

    expect(authorization).toBe(`Bearer ${mockToken}`);
  });

  it("fetches an employee by ID", async () => {
    const result = await getEmployeeById(mockEmployee._id);

    expect(result).toEqual(mockEmployee);
  });

  it("creates an employee", async () => {
    const result = await createEmployee(validEmployeeForm);

    expect(result).toMatchObject(validEmployeeForm);
    expect(result).toHaveProperty("_id");
  });

  it("updates an employee", async () => {
    const result = await updateEmployee({
      id: mockEmployee._id,
      data: {
        salary: 80000,
      },
    });

    expect(result.salary).toBe(80000);
    expect(result._id).toBe(mockEmployee._id);
  });

  it("deletes an employee", async () => {
    const result = await deleteEmployee(mockEmployee._id);

    expect(result.success).toBe(true);
  });

  it("restores a deleted employee", async () => {
    const result = await restoreEmployee(mockEmployee._id);

    expect(result.isDeleted).toBe(false);
    expect(result.deletedAt).toBeNull();
  });

  it("handles employee not found errors", async () => {
    await expect(
      getEmployeeById("missing-employee")
    ).rejects.toMatchObject({
      response: {
        status: 404,
      },
    });
  });

  it("handles duplicate employee errors", async () => {
    server.use(
      http.post(`${API_URL}/employees`, () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Employee already exists",
          },
          { status: 409 }
        );
      })
    );

    await expect(
      createEmployee(validEmployeeForm)
    ).rejects.toMatchObject({
      response: {
        status: 409,
      },
    });
  });

  it("handles server errors", async () => {
    server.use(
      http.get(`${API_URL}/employees`, () => {
        return HttpResponse.json(
          {
            success: false,
            message: "Internal server error",
          },
          { status: 500 }
        );
      })
    );

    await expect(
      getEmployees({ page: 1, limit: 10 })
    ).rejects.toMatchObject({
      response: {
        status: 500,
      },
    });
  });
});