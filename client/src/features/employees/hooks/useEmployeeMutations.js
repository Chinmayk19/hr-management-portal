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

export const useCreateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEmployee,

    onSuccess: async (employee) => {
      queryClient.setQueryData(
        ["employees", "detail", employee._id],
        employee
      );

      await invalidateEmployeeQueries(queryClient);
    },
  });
};

export const useUpdateEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateEmployee,

    onSuccess: async (employee) => {
      queryClient.setQueryData(
        ["employees", "detail", employee._id],
        employee
      );

      await invalidateEmployeeQueries(queryClient);
    },
  });
};

export const useDeleteEmployee = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteEmployee,

    onSuccess: async (_, id) => {
      await queryClient.cancelQueries({
        queryKey: ["employees", "detail", id],
        exact: true,
      });

      queryClient.removeQueries({
        queryKey: ["employees", "detail", id],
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

    onSuccess: async (employee) => {
      queryClient.setQueryData(
        ["employees", "detail", employee._id],
        employee
      );

      await invalidateEmployeeQueries(queryClient);
    },
  });
};