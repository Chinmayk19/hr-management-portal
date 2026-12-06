import mongoose from "mongoose";
import { env } from "./config/env.js";
import connectDB from "./config/db.js";
import { connectRedis, redisClient } from "./config/redis.js";

let server;
let isShuttingDown = false;

const shutdown = async (signal) => {
  if (isShuttingDown) return;

  isShuttingDown = true;

  console.log(`${signal} received. Shutting down gracefully...`);

  const forceShutdown = setTimeout(() => {
    console.error("Graceful shutdown timed out");
    process.exit(1);
  }, 10000);

  try {
    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) return reject(error);
          resolve();
        });
      });

      console.log("HTTP server closed");
    }

    await mongoose.disconnect();
    console.log("MongoDB connection closed");

    if (redisClient.isOpen) {
      await redisClient.close();
      console.log("Redis connection closed");
    }

    clearTimeout(forceShutdown);
    process.exit(0);
  } catch (error) {
    console.error("Shutdown failed:", error);
    clearTimeout(forceShutdown);
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await connectDB();
    await connectRedis();

    const { default: app } = await import("./app.js");

    server = app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
