import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/user.model.js";
import { env } from "../config/env.js";

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1. Check authorization header
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication token is required",
    });
  }

  // 2. Extract token
  const token = authHeader.split(" ")[1];

  // 3. Verify token
  let decoded;

  try {
    decoded = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message:
        error.name === "TokenExpiredError"
          ? "Token has expired"
          : "Invalid authentication token",
    });
  }

  // 4. Validate user ID
  if (!mongoose.isObjectIdOrHexString(decoded.userId)) {
    return res.status(401).json({
      success: false,
      message: "Invalid authentication token",
    });
  }

  // 5. Verify user exists and is active
  const user = await User.findOne({
    _id: decoded.userId,
    isActive: true,
  }).lean();

  if (!user) {
    return res.status(401).json({
      success: false,
      message: "User not found or inactive",
    });
  }

  // 6. Attach authenticated user
  req.user = user;

  next();
};