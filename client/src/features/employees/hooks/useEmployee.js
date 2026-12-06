import { useQuery } from "@tanstack/react-query";
import { getEmployeeById } from "../api/employees.api";

export const useEmployee = (id) => {
  return useQuery({
    queryKey: ["employees", "detail", id],
    queryFn: ({ signal }) => getEmployeeById(id, signal),
    enabled: Boolean(id),
  });
};