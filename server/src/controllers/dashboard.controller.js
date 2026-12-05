import Employee from "../models/employee.model.js";
import { getCache, setCache } from "../services/cache.service.js";

export const getDashboardStats = async (req, res) => {
  const cacheKey = "employees:dashboard:stats";

  const cachedData = await getCache(cacheKey);

  if (cachedData) {
    res.setHeader("X-Cache", "HIT");

    return res.status(200).json(cachedData);
  }

  const [stats] = await Employee.aggregate([
    {
      $match: {
        isDeleted: false,
      },
    },
    {
      $facet: {
        overview: [
          {
            $group: {
              _id: null,
              totalEmployees: { $sum: 1 },
              activeEmployees: {
                $sum: {
                  $cond: [{ $eq: ["$status", "Active"] }, 1, 0],
                },
              },
              inactiveEmployees: {
                $sum: {
                  $cond: [{ $eq: ["$status", "Inactive"] }, 1, 0],
                },
              },
              onLeaveEmployees: {
                $sum: {
                  $cond: [{ $eq: ["$status", "On Leave"] }, 1, 0],
                },
              },
              totalSalary: { $sum: "$salary" },
              averageSalary: { $avg: "$salary" },
            },
          },
          {
            $project: {
              _id: 0,
              totalEmployees: 1,
              activeEmployees: 1,
              inactiveEmployees: 1,
              onLeaveEmployees: 1,
              totalSalary: 1,
              averageSalary: {
                $round: ["$averageSalary", 2],
              },
            },
          },
        ],

        departmentDistribution: [
          {
            $group: {
              _id: "$department",
              count: { $sum: 1 },
            },
          },
          {
            $project: {
              _id: 0,
              department: "$_id",
              count: 1,
            },
          },
          {
            $sort: { count: -1, department: 1 },
          },
        ],
      },
    },
  ]);

  const response = {
    success: true,
    message: "Dashboard statistics fetched successfully",
    data: {
      overview: stats?.overview[0] ?? {
        totalEmployees: 0,
        activeEmployees: 0,
        inactiveEmployees: 0,
        onLeaveEmployees: 0,
        totalSalary: 0,
        averageSalary: 0,
      },
      departmentDistribution: stats?.departmentDistribution ?? [],
    },
  };

  await setCache(cacheKey, response, 60);

  res.setHeader("X-Cache", "MISS");

  return res.status(200).json(response);
};
