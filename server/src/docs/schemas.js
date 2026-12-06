export const schemas = {
  ErrorResponse: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        example: false,
      },
      message: {
        type: "string",
        example: "Employee not found",
      },
    },
  },

  SuccessResponse: {
    type: "object",
    properties: {
      success: {
        type: "boolean",
        example: true,
      },
      message: {
        type: "string",
        example: "Operation completed successfully",
      },
    },
  },

  ValidationError: {
    allOf: [
      {
        $ref: "#/components/schemas/ErrorResponse",
      },
      {
        type: "object",
        properties: {
          errors: {
            type: "array",
            items: {
              type: "object",
              properties: {
                field: { type: "string" },
                message: { type: "string" },
              },
            },
          },
        },
      },
    ],
  },

  LoginRequest: {
    type: "object",
    required: ["email", "password"],
    additionalProperties: false,
    properties: {
      email: {
        type: "string",
        format: "email",
        example: "hr@example.com",
      },
      password: {
        type: "string",
        format: "password",
      },
    },
  },

  User: {
    type: "object",
    properties: {
      id: { type: "string" },
      name: { type: "string", example: "HR Manager" },
      email: {
        type: "string",
        format: "email",
        example: "hr@example.com",
      },
    },
  },

  CreateEmployee: {
    type: "object",
    additionalProperties: false,
    required: ["employeeId", "firstName", "lastName", "email", "department", "designation", "salary", "joiningDate"],
    properties: {
      employeeId: { type: "string", example: "EMP10001" },
      firstName: { type: "string", example: "Rahul" },
      lastName: { type: "string", example: "Sharma" },
      email: {
        type: "string",
        format: "email",
        example: "rahul@example.com",
      },
      department: { type: "string", example: "Engineering" },
      designation: {
        type: "string",
        example: "Software Engineer",
      },
      salary: {
        type: "number",
        minimum: 0,
        example: 65000,
      },
      joiningDate: {
        type: "string",
        format: "date",
        example: "2026-01-15",
      },
      status: {
        type: "string",
        enum: ["Active", "Inactive", "On Leave"],
        default: "Active",
      },
    },
  },

  UpdateEmployee: {
    type: "object",
    additionalProperties: false,
    minProperties: 1,
    properties: {
      firstName: { type: "string" },
      lastName: { type: "string" },
      department: { type: "string" },
      designation: { type: "string" },
      salary: { type: "number", minimum: 0 },
      status: {
        type: "string",
        enum: ["Active", "Inactive", "On Leave"],
      },
    },
  },

  Employee: {
    type: "object",
    properties: {
      _id: { type: "string" },
      employeeId: { type: "string" },
      firstName: { type: "string" },
      lastName: { type: "string" },
      email: { type: "string", format: "email" },
      department: { type: "string" },
      designation: { type: "string" },
      salary: { type: "number" },
      joiningDate: {
        type: "string",
        format: "date-time",
      },
      status: {
        type: "string",
        enum: ["Active", "Inactive", "On Leave"],
      },
      isDeleted: { type: "boolean" },
      deletedAt: {
        type: "string",
        format: "date-time",
        nullable: true,
      },
      createdAt: {
        type: "string",
        format: "date-time",
      },
      updatedAt: {
        type: "string",
        format: "date-time",
      },
      __v: { type: "integer" },
    },
  },

  Pagination: {
    type: "object",
    properties: {
      currentPage: { type: "integer", example: 1 },
      totalPages: { type: "integer", example: 1000 },
      totalEmployees: { type: "integer", example: 10000 },
      limit: { type: "integer", example: 10 },
      hasNextPage: { type: "boolean", example: true },
      hasPreviousPage: { type: "boolean", example: false },
    },
  },
  DashboardStats: {
    type: "object",
    properties: {
      overview: {
        type: "object",
        properties: {
          totalEmployees: {
            type: "integer",
            example: 10000,
          },
          activeEmployees: {
            type: "integer",
            example: 7000,
          },
          inactiveEmployees: {
            type: "integer",
            example: 2000,
          },
          onLeaveEmployees: {
            type: "integer",
            example: 1000,
          },
          totalSalary: {
            type: "number",
            example: 650000000,
          },
          averageSalary: {
            type: "number",
            example: 65000,
          },
        },
      },
      departmentDistribution: {
        type: "array",
        items: {
          type: "object",
          properties: {
            department: {
              type: "string",
              example: "Engineering",
            },
            count: {
              type: "integer",
              example: 1700,
            },
          },
        },
      },
    },
  },
};
