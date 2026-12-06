import { useEffect } from "react";

import {
  useQuery,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import { getEmployees } from "../api/employees.api";

const employeeQueryOptions = (params) => ({
  queryKey: ["employees", "list", params],
  queryFn: ({ signal }) => getEmployees(params, signal),
});

export const useEmployees = (params, enabled = true) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    ...employeeQueryOptions(params),
    placeholderData: keepPreviousData,
    enabled,
  });

  const hasNextPage = query.data?.pagination?.hasNextPage;
  const isPlaceholderData = query.isPlaceholderData;
  const isSuccess = query.isSuccess;
  const isFetching = query.isFetching;

  useEffect(() => {
    if (
      !enabled ||
      !isSuccess ||
      isFetching ||
      isPlaceholderData ||
      !hasNextPage
    ) {
      return;
    }

    const nextPageParams = {
      ...params,
      page: params.page + 1,
    };

    void queryClient.prefetchQuery(
      employeeQueryOptions(nextPageParams)
    );
  }, [
    queryClient,
    params,
    enabled,
    isSuccess,
    isFetching,
    isPlaceholderData,
    hasNextPage,
  ]);

  return query;
};