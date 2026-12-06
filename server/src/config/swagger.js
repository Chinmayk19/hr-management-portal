import swaggerJsdoc from "swagger-jsdoc";
import { fileURLToPath } from "node:url";
import { schemas } from "../docs/schemas.js";

const routesPath = fileURLToPath(new URL("../routes/*.js", import.meta.url)).replace(/\\/g, "/");

const appPath = fileURLToPath(
  new URL("../app.js", import.meta.url)
).replace(/\\/g, "/");

const options = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "HR Management Portal API",
      version: "1.0.0",
      description: "REST API for managing employees, HR authentication, and dashboard statistics.",
    },

    servers: [
      {
        url: "/",
        description: "Current API server",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas,
    },

    tags: [
      {
        name: "Health",
        description: "API health monitoring",
      },
      {
        name: "Authentication",
        description: "HR authentication and authorization",
      },
      {
        name: "Employees",
        description: "Employee management operations",
      },
      {
        name: "Dashboard",
        description: "Dashboard statistics and analytics",
      },
    ],
  },

  apis: [routesPath, appPath],
  failOnErrors: true,
};

export const swaggerSpec = swaggerJsdoc(options);
