import dotenv from "dotenv";
import mongoose from "mongoose";
import { beforeAll, beforeEach, afterAll } from "vitest";

const result = dotenv.config({
  path: ".env.test",
  override: true,
});

if (result.error) {
  throw new Error("Unable to load .env.test");
}

// Safety checks
if (process.env.NODE_ENV !== "test") {
  throw new Error("Tests must run in the test environment");
}

const mongoUri = new URL(process.env.MONGO_URI);

if (mongoUri.pathname !== "/hr_management_portal_test") {
  throw new Error("Tests must use the dedicated test database");
}

if (process.env.REDIS_URL !== "redis://127.0.0.1:6380") {
  throw new Error("Tests must use the dedicated test Redis instance");
}

let redisClient;

// Connect before running tests
beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10000,
  });

  if (mongoose.connection.name !== "hr_management_portal_test") {
    throw new Error("Unsafe database connection");
  }

  const redis = await import("../src/config/redis.js");

  redisClient = redis.redisClient;

  await redis.connectRedis();
});

// Clean test data before each test
beforeEach(async () => {
  if (mongoose.connection.name !== "hr_management_portal_test") {
    throw new Error("Unsafe database cleanup");
  }

  const collections = mongoose.connection.collections;

  await Promise.all(
    Object.values(collections).map((collection) =>
      collection.deleteMany({})
    )
  );

  await redisClient.flushDb();
});

// Disconnect after running tests
afterAll(async () => {
  try {
    if (redisClient?.isOpen) {
      await redisClient.close();
    }
  } finally {
    await mongoose.disconnect();
  }
});