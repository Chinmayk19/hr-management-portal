import api from "../../../lib/axios";

export const getEmployees = async (params, signal) => {
  const response = await api.get("/employees", {
    params,
    signal,
  });

  return response.data;
};