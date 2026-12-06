import mongoose from "mongoose";
import { env } from "../config/env.js";

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON request body",
    });
  }

  if (err.type === "entity.too.large") {
    return res.status(413).json({
      success: false,
      message: "Request body is too large",
    });
  }

  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      success: false,
      message: env.NODE_ENV === "production" ? "Invalid request data" : err.message,
    });
  }

  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      message: "Invalid employee ID format",
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Duplicate value already exists",
    });
  }

  if (env.NODE_ENV === "production") {
    console.error("Unexpected error:", {
      name: err.name,
      code: err.code,
    });
  } else {
    console.error("Unexpected error:", err);
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};
