import express from "express";
import { login,getMe } from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { loginLimiter } from "../middlewares/rateLimit.middleware.js";
import { validate } from "../middlewares/validate.middleware.js";
import { loginSchema } from "../validations/auth.validation.js";


const router = express.Router();

router.post("/login", loginLimiter, validate(loginSchema), login);
router.get("/me", authenticate, getMe);

export default router;