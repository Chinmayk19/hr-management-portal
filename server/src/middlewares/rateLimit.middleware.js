import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { redisClient } from "../config/redis.js";

const createRedisStore = (prefix) => {
  return new RedisStore({
    sendCommand: (...args) => {
      if (!redisClient.isReady) {
        throw new Error("Redis is unavailable");
      }

      return redisClient
        .withCommandOptions({
          abortSignal: AbortSignal.timeout(500),
        })
        .sendCommand(args);
    },
    prefix,
  });
};

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: "draft-8",
  legacyHeaders: false,

  store: createRedisStore("ratelimit:api:"),
  passOnStoreError: true,

  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true,

  store: createRedisStore("ratelimit:login:"),
  passOnStoreError: false,

  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});