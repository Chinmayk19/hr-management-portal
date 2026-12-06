import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createEmployee,
  updateEmployee,
  deleteEmployee,
  restoreEmployee,
} from "../api/employees.api";

const invalidateEmployeeQueries = (queryClient) => {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: ["employees", "list"],
    }),
    queryClient.invalidateQueries({
      queryKey: ["dashboard", "stats"],
    }),
  ]);
};

const syncEmployeeCache = async (queryClient, employee) => {
  const queryKey = ["employees", "detail", employee._id];

  await queryClient.cancelQueries({
    queryKey,
    exact: true,
  });

  queryClient.setQueryData(queryKey, employee);

  await invalidateEmployeeQueries(queryClient);
};

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEmployee,

    onSuccess: (employee) =>
      syncEmployeeCache(queryClient, employee),
  });
};

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateEmployee,

    onSuccess: (employee) =>
      syncEmployeeCache(queryClient, employee),
  });
};

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteEmployee,

    onSuccess: async (_, id) => {
      const queryKey = ["employees", "detail", id];

      await queryClient.cancelQueries({
        queryKey,
        exact: true,
      });

      queryClient.removeQueries({
        queryKey,
        exact: true,
      });

      await invalidateEmployeeQueries(queryClient);
    },
  });
};

export const useRestoreEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: restoreEmployee,

    onSuccess: (employee) =>
      syncEmployeeCache(queryClient, employee),
  });
};