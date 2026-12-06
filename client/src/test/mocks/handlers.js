import { http, HttpResponse } from "msw";

import {
  API_URL,
  mockUser,
  mockToken,
  mockEmployee,
  mockEmployees,
  mockDashboard,
  createEmployeeListResponse,
} from "../fixtures";

export const handlers = [
  http.post(`${API_URL}/auth/login`, async ({ request }) => {
    const credentials = await request.json();

    if (
      credentials.email !== mockUser.email ||
      credentials.password !== "test-password"
    ) {
      return HttpResponse.json(
        {
          success: false,
          message: "Invalid credentials",
        },
        { status: 401 }
      );
    }

    return HttpResponse.json({
      success: true,
      data: {
        token: mockToken,
        user: mockUser,
      },
    });
  }),

  http.get(`${API_URL}/auth/me`, ({ request }) => {
    if (
      request.headers.get("Authorization") !==
      `Bearer ${mockToken}`
    ) {
      return HttpResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    return HttpResponse.json({
      success: true,
      data: mockUser,
    });
  }),

  http.get(`${API_URL}/employees`, ({ request }) => {
    const url = new URL(request.url);

    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 10);
    const search = url.searchParams.get("search")?.toLowerCase();
    const department = url.searchParams.get("department");
    const status = url.searchParams.get("status");
    const sortBy = url.searchParams.get("sortBy");
    const sortOrder = url.searchParams.get("sortOrder");

    let employees = [...mockEmployees];

    if (search) {
      employees = employees.filter((employee) =>
        [
          employee.firstName,
          employee.lastName,
          employee.email,
          employee.employeeId,
        ].some((value) =>
          value.toLowerCase().includes(search)
        )
      );
    }

    if (department) {
      employees = employees.filter(
        (employee) => employee.department === department
      );
    }

    if (status) {
      employees = employees.filter(
        (employee) => employee.status === status
      );
    }

    if (sortBy) {
      employees.sort((a, b) => {
        const first = a[sortBy];
        const second = b[sortBy];

        const result =
          typeof first === "number"
            ? first - second
            : String(first).localeCompare(String(second));

        return sortOrder === "desc" ? -result : result;
      });
    }

    return HttpResponse.json(
      createEmployeeListResponse(employees, page, limit)
    );
  }),

  http.get(`${API_URL}/employees/:id`, ({ params }) => {
    const employee = mockEmployees.find(
      (item) => item._id === params.id
    );

    if (!employee) {
      return HttpResponse.json(
        {
          success: false,
          message: "Employee not found",
        },
        { status: 404 }
      );
    }

    return HttpResponse.json({
      success: true,
      data: employee,
    });
  }),

  http.post(`${API_URL}/employees`, async ({ request }) => {
    const data = await request.json();

    return HttpResponse.json(
      {
        success: true,
        data: {
          ...data,
          _id: "507f1f77bcf86cd799439013",
        },
      },
      { status: 201 }
    );
  }),

  http.patch(
    `${API_URL}/employees/:id/restore`,
    ({ params }) => {
      return HttpResponse.json({
        success: true,
        data: {
          ...mockEmployee,
          _id: params.id,
          isDeleted: false,
          deletedAt: null,
        },
      });
    }
  ),

  http.patch(
    `${API_URL}/employees/:id`,
    async ({ request, params }) => {
      const data = await request.json();

      const employee = mockEmployees.find(
        (item) => item._id === params.id
      );

      if (!employee) {
        return HttpResponse.json(
          {
            success: false,
            message: "Employee not found",
          },
          { status: 404 }
        );
      }

      return HttpResponse.json({
        success: true,
        data: {
          ...employee,
          ...data,
        },
      });
    }
  ),

  http.delete(`${API_URL}/employees/:id`, () => {
    return HttpResponse.json({
      success: true,
      message: "Employee deleted successfully",
    });
  }),

  http.get(`${API_URL}/dashboard/stats`, () => {
    return HttpResponse.json({
      success: true,
      data: mockDashboard,
    });
  }),
];