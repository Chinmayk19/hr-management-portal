import api from "../../../lib/axios";

export const getEmployees = async (params, signal) => {
  const response = await api.get("/employees", {
    params,
    signal,
  });

  return response.data;
};

export const getEmployeeById = async (id, signal) => {
  const response = await api.get(`/employees/${id}`, {
    signal,
  });

  return response.data.data;
};

export const createEmployee = async (employee) => {
  const response = await api.post("/employees", employee);

  return response.data.data;
};

export const updateEmployee = async ({ id, data }) => {
  const response = await api.patch(`/employees/${id}`, data);

  return response.data.data;
};

export const deleteEmployee = async (id) => {
  const response = await api.delete(`/employees/${id}`);

  return response.data;
};

export const restoreEmployee = async (id) => {
  const response = await api.patch(`/employees/${id}/restore`);

  return response.data.data;
};