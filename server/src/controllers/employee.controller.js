import mongoose from "mongoose";
import Employee from "../models/employee.model.js";
import { getCache, setCache } from "../services/cache.service.js";
import { invalidateEmployeeCache } from "../services/employeeCache.service.js";

const allowedSortFields = [
  "_id",
  "employeeId",
  "firstName",
  "lastName",
  "department",
  "salary",
  "joiningDate",
  "createdAt",
];

export const getEmployees = async (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);

  const {
    department,
    status,
    search,
    sortBy = "_id",
    sortOrder = "asc",
  } = req.query;

  // Pagination validation
  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid pagination parameters",
    });
  }

  const skip = (page - 1) * limit;

  if (!Number.isSafeInteger(skip)) {
    return res.status(400).json({
      success: false,
      message: "Pagination offset is too large",
    });
  }

  const filter = { isDeleted: false };

  // Department filtering
  if (department !== undefined) {
    if (typeof department !== "string" || !department.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid department",
      });
    }

    filter.department = department.trim();
  }

  // Status filtering
  if (status !== undefined) {
    const allowedStatuses =
      Employee.schema.path("status").enumValues;

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    filter.status = status;
  }

  // Search validation
  if (search !== undefined) {
    if (
      typeof search !== "string" ||
      !search.trim() ||
      search.length > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid search parameter",
      });
    }

    const escapedSearch = search
      .trim()
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const searchPattern = {
      $regex: escapedSearch,
      $options: "i",
    };

    filter.$or = [
      { firstName: searchPattern },
      { lastName: searchPattern },
      { email: searchPattern },
      { employeeId: searchPattern },
    ];
  }

  // Sorting validation
  if (!allowedSortFields.includes(sortBy)) {
    return res.status(400).json({
      success: false,
      message: "Invalid sort field",
    });
  }

  if (!["asc", "desc"].includes(sortOrder)) {
    return res.status(400).json({
      success: false,
      message: "Invalid sort order",
    });
  }

  const sortDirection = sortOrder === "asc" ? 1 : -1;

  const sort = {
    [sortBy]: sortDirection,
    _id: sortDirection,
  };

  // Generate Redis cache key
  const cacheKey = `employees:list:${JSON.stringify({
    page,
    limit,
    department: department?.trim() ?? "",
    status: status ?? "",
    search: search?.trim() ?? "",
    sortBy,
    sortOrder,
  })}`;

  // Check Redis cache
  const cachedData = await getCache(cacheKey);

  if (cachedData) {
    res.setHeader("X-Cache", "HIT");

    return res.status(200).json(cachedData);
  }

  // Fetch from MongoDB on cache miss
  const [employees, totalEmployees] = await Promise.all([
    Employee.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .lean(),

    Employee.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(totalEmployees / limit);

  const response = {
    success: true,
    message: "Employees fetched successfully",
    data: employees,
    pagination: {
      currentPage: page,
      totalPages,
      totalEmployees,
      limit,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };

  // Store response in Redis for 60 seconds
  await setCache(cacheKey, response, 60);

  res.setHeader("X-Cache", "MISS");

  return res.status(200).json(response);
};

export const getEmployeeById = async (req, res) => {
  const { id } = req.params;

  // Validate employee ID
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid employee ID format",
    });
  }

  // Generate cache key
  const cacheKey = `employees:detail:${id.toLowerCase()}`;

  // Check Redis cache
  const cachedData = await getCache(cacheKey);

  if (cachedData) {
    res.setHeader("X-Cache", "HIT");

    return res.status(200).json(cachedData);
  }

  // Fetch employee from MongoDB
  const employee = await Employee.findOne({
    _id: id,
    isDeleted: false,
  }).lean();

  if (!employee) {
    return res.status(404).json({
      success: false,
      message: "Employee not found",
    });
  }

  const response = {
    success: true,
    message: "Employee fetched successfully",
    data: employee,
  };

  // Store employee in Redis
  await setCache(cacheKey, response, 60);

  res.setHeader("X-Cache", "MISS");

  return res.status(200).json(response);
};

export const createEmployee = async (req, res) => {
  const employee = await Employee.create(req.body);

  await invalidateEmployeeCache();

  return res.status(201).json({
    success: true,
    message: "Employee created successfully",
    data: employee,
  });
};

export const updateEmployee = async (req, res) => {
  const { id } = req.params;

  const updatedEmployee = await Employee.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: req.body,
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!updatedEmployee) {
    return res.status(404).json({
      success: false,
      message: "Employee not found",
    });
  }

  await invalidateEmployeeCache(id);

  return res.status(200).json({
    success: true,
    message: "Employee updated successfully",
    data: updatedEmployee,
  });
};

export const deleteEmployee = async (req, res) => {
  const { id } = req.params;

  const deletedEmployee = await Employee.findOneAndUpdate(
    {
      _id: id,
      isDeleted: false,
    },
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!deletedEmployee) {
    return res.status(404).json({
      success: false,
      message: "Employee not found or already deleted",
    });
  }

  await invalidateEmployeeCache(id);

  return res.status(200).json({
    success: true,
    message: "Employee deleted successfully",
  });
};

export const restoreEmployee = async (req, res) => {
  const { id } = req.params;

  const restoredEmployee = await Employee.findOneAndUpdate(
    {
      _id: id,
      isDeleted: true,
    },
    {
      $set: {
        isDeleted: false,
        deletedAt: null,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    },
  );

  if (!restoredEmployee) {
    return res.status(404).json({
      success: false,
      message: "Deleted employee not found",
    });
  }

  await invalidateEmployeeCache(id);
  
  return res.status(200).json({
    success: true,
    message: "Employee restored successfully",
    data: restoredEmployee,
  });
};
