export const getEmployeeDefaultValues = (employee) => ({
  employeeId: employee?.employeeId ?? "",
  firstName: employee?.firstName ?? "",
  lastName: employee?.lastName ?? "",
  email: employee?.email ?? "",
  department: employee?.department ?? "",
  designation: employee?.designation ?? "",
  salary: employee?.salary ?? "",
  joiningDate: employee?.joiningDate?.slice(0, 10) ?? "",
  status: employee?.status ?? "Active",
});