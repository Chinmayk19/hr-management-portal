export const API_URL = "http://localhost:5000/api";

export const mockUser = {
  id: "user-1",
  name: "HR Manager",
  email: "hr@example.com",
};

export const mockToken = "mock-test-token";

export const mockEmployee = {
  _id: "507f1f77bcf86cd799439011",
  employeeId: "EMP0001",
  firstName: "Rahul",
  lastName: "Sharma",
  email: "rahul@example.com",
  department: "Engineering",
  designation: "Software Engineer",
  salary: 65000,
  joiningDate: "2025-06-15T00:00:00.000Z",
  status: "Active",
};

export const secondEmployee = {
  ...mockEmployee,
  _id: "507f1f77bcf86cd799439012",
  employeeId: "EMP0002",
  firstName: "Priya",
  lastName: "Patil",
  email: "priya@example.com",
  department: "HR",
  designation: "HR Executive",
  salary: 45000,
  status: "Inactive",
};

export const mockEmployees = [
  mockEmployee,
  secondEmployee,
];

export const validEmployeeForm = {
  employeeId: "EMP0003",
  firstName: "Amit",
  lastName: "Joshi",
  email: "amit@example.com",
  department: "Engineering",
  designation: "Frontend Developer",
  salary: 50000,
  joiningDate: "2025-07-01",
  status: "Active",
};

export const mockDashboard = {
  overview: {
    totalEmployees: 120,
    activeEmployees: 100,
    inactiveEmployees: 12,
    onLeaveEmployees: 8,
    totalSalary: 6000000,
    averageSalary: 50000,
  },

  departmentDistribution: [
    {
      department: "Engineering",
      count: 80,
    },
    {
      department: "HR",
      count: 40,
    },
  ],
};

export const createEmployeeListResponse = (
  employees = mockEmployees,
  page = 1,
  limit = 10
) => {
  const totalEmployees = employees.length;
  const totalPages = Math.ceil(totalEmployees / limit);
  const start = (page - 1) * limit;

  return {
    success: true,
    message: "Employees fetched successfully",
    data: employees.slice(start, start + limit),

    pagination: {
      currentPage: page,
      totalPages,
      totalEmployees,
      limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
};