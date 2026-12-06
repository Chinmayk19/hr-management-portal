import express from "express";
import cors from "cors";
import helmet from "helmet";
import employeeRoutes from "./routes/employee.routes.js";
import authRoutes from "./routes/auth.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import { apiLimiter } from "./middlewares/rateLimit.middleware.js";
import { notFound } from "./middlewares/notFound.middleware.js";
import { env } from "./config/env.js";

const app = express();

if (env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// Security middleware
app.use(helmet());

app.use(
  cors({
    origin: env.CLIENT_URL,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

if (env.NODE_ENV === "development") {
  const { default: swaggerUi } = await import("swagger-ui-express");
  const { swaggerSpec } = await import("./config/swagger.js");

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

// Rate limiting
app.use("/api", apiLimiter);

// Body parsing middleware
app.use(express.json({ limit: "100kb" }));

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: Check API health
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API is running successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *             example:
 *               success: true
 *               message: HR Management API is running
 *       429:
 *         description: Too many requests
 */

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "HR Management API is running",
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/dashboard", dashboardRoutes);

// Unknown routes
app.use(notFound);

// Error handler
app.use(errorHandler);

export default app;
