import express from "express";
import { getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee, restoreEmployee } from "../controllers/employee.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";


import {
  createEmployeeSchema,
  updateEmployeeSchema,
} from "../validations/employee.validation.js";


const router = express.Router();

// Protect all employee routes
router.use(authenticate);

// Get employee
router.get("/", getEmployees);
router.get("/:id", getEmployeeById);

// Create employee
router.post("/", validate(createEmployeeSchema), createEmployee);

// Update employee
router.patch("/:id", validate(updateEmployeeSchema), updateEmployee);

// Delete employee
router.delete("/:id", deleteEmployee);

// Restore employee
router.patch("/:id/restore", restoreEmployee);

export default router;