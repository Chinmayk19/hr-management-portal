import {
  deleteCache,
  deleteCacheByPattern,
} from "./cache.service.js";

export const invalidateEmployeeCache = async (employeeId) => {
  const operations = [
    deleteCacheByPattern("employees:list:*"),
    deleteCache("employees:dashboard:stats"),
  ];

  if (employeeId) {
    operations.push(
      deleteCache(
        `employees:detail:${employeeId.toString().toLowerCase()}`
      )
    );
  }

  await Promise.all(operations);
};