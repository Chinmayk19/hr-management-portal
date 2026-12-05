import { createClient } from "redis";
import { env } from "./env.js";

export const redisClient = createClient({
  url: env.REDIS_URL,
  disableOfflineQueue: true,
  socket: {
    connectTimeout: 5000,
    reconnectStrategy: (retries) => {
      if (retries >= 10) {
        return new Error("Redis maximum reconnection attempts reached");
      }

      return Math.min(retries * 200, 3000);
    },
  },
});

redisClient.on("error", (error) => {
  console.error("Redis error:", error.message);
});

redisClient.on("ready", () => {
  console.log("Redis connected successfully");
});

export const connectRedis = async () => {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
};
