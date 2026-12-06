import { describe, it, expect } from "vitest";
import mongoose from "mongoose";

describe("Test environment connectivity", () => {
  it("should connect to MongoDB", () => {
    expect(mongoose.connection.readyState).toBe(1);
  });

  it("should use the dedicated test database", () => {
    expect(mongoose.connection.name).toBe(
      "hr_management_portal_test"
    );
  });

  it("should connect to Redis", async () => {
    const { redisClient } = await import(
      "../src/config/redis.js"
    );

    expect(await redisClient.ping()).toBe("PONG");
  });
});