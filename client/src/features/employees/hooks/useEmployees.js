import {
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query";
import { getEmployees } from "../api/employees.api";

export const useEmployees = (params) => {
  return useQuery({
    queryKey: ["employees", "list", params],
    queryFn: ({ signal }) => getEmployees(params, signal),
    placeholderData: keepPreviousData,
  });
};