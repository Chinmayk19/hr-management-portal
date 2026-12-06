import express from "express";
import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  restoreEmployee,
} from "../controllers/employee.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";

import { createEmployeeSchema, updateEmployeeSchema } from "../validations/employee.validation.js";

const router = express.Router();

// Protect all employee routes
router.use(authenticate);

/**
 * @swagger
 * /api/employees:
 *   get:
 *     summary: Get all employees
 *     description: Fetch employees with pagination, filtering, searching, sorting and Redis caching. Soft-deleted employees are excluded.
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         description: Page number
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *       - in: query
 *         name: limit
 *         description: Number of employees per page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *       - in: query
 *         name: department
 *         description: Filter by a single department
 *         schema:
 *           type: string
 *           example: Engineering
 *       - in: query
 *         name: status
 *         description: Filter by employee status
 *         schema:
 *           type: string
 *           enum: [Active, Inactive, On Leave]
 *       - in: query
 *         name: search
 *         description: Case-insensitive search by first name, last name, email or employee ID
 *         schema:
 *           type: string
 *           minLength: 1
 *           maxLength: 100
 *       - in: query
 *         name: sortBy
 *         description: Field used for sorting
 *         schema:
 *           type: string
 *           enum: [_id, employeeId, firstName, lastName, department, salary, joiningDate, createdAt]
 *           default: _id
 *       - in: query
 *         name: sortOrder
 *         description: Sorting direction
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *           default: asc
 *     responses:
 *       200:
 *         description: Employees fetched successfully
 *         headers:
 *           X-Cache:
 *             description: Redis cache status
 *             schema:
 *               type: string
 *               enum: [HIT, MISS]
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: array
 *                       items:
 *                         $ref: '#/components/schemas/Employee'
 *                     pagination:
 *                       $ref: '#/components/schemas/Pagination'
 *       400:
 *         description: Invalid query parameters
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *       429:
 *         description: Too many requests
 *       500:
 *         description: Internal server error
 */
router.get("/", getEmployees);

/**
 * @swagger
 * /api/employees/{id}:
 *   get:
 *     summary: Get employee by ID
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB employee ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[a-fA-F0-9]{24}$'
 *     responses:
 *       200:
 *         description: Employee fetched successfully
 *         headers:
 *           X-Cache:
 *             description: Redis cache status
 *             schema:
 *               type: string
 *               enum: [HIT, MISS]
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Employee'
 *       400:
 *         description: Invalid employee ID format
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Employee not found
 *       429:
 *         description: Too many requests
 *       500:
 *         description: Internal server error
 */
router.get("/:id", getEmployeeById);

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Create a new employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateEmployee'
 *     responses:
 *       201:
 *         description: Employee created successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Employee'
 *       400:
 *         description: Invalid employee data
 *       401:
 *         description: Unauthorized
 *       409:
 *         description: Employee ID or email already exists
 *       413:
 *         description: Request body is too large
 *       429:
 *         description: Too many requests
 *       500:
 *         description: Internal server error
 */
router.post("/", validate(createEmployeeSchema), createEmployee);

/**
 * @swagger
 * /api/employees/{id}:
 *   patch:
 *     summary: Update an existing employee
 *     description: Partially updates the allowed employee fields.
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB employee ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[a-fA-F0-9]{24}$'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateEmployee'
 *     responses:
 *       200:
 *         description: Employee updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Employee'
 *       400:
 *         description: Invalid employee ID or request body
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Employee not found
 *       413:
 *         description: Request body is too large
 *       429:
 *         description: Too many requests
 *       500:
 *         description: Internal server error
 */
router.patch("/:id", validate(updateEmployeeSchema), updateEmployee);

/**
 * @swagger
 * /api/employees/{id}:
 *   delete:
 *     summary: Soft delete an employee
 *     description: Marks the employee as deleted without permanently removing the record.
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB employee ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[a-fA-F0-9]{24}$'
 *     responses:
 *       200:
 *         description: Employee deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Invalid employee ID format
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Employee not found or already deleted
 *       429:
 *         description: Too many requests
 *       500:
 *         description: Internal server error
 */
router.delete("/:id", deleteEmployee);

/**
 * @swagger
 * /api/employees/{id}/restore:
 *   patch:
 *     summary: Restore a soft-deleted employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: MongoDB employee ObjectId
 *         schema:
 *           type: string
 *           pattern: '^[a-fA-F0-9]{24}$'
 *     responses:
 *       200:
 *         description: Employee restored successfully
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/SuccessResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Employee'
 *       400:
 *         description: Invalid employee ID format
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Deleted employee not found
 *       429:
 *         description: Too many requests
 *       500:
 *         description: Internal server error
 */
router.patch("/:id/restore", restoreEmployee);

export default router;
