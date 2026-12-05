import { redisClient } from "../config/redis.js";

const CACHE_TIMEOUT = 500;

const withTimeout = async (operation) => {
  let timer;

  try {
    return await Promise.race([
      operation(),
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          reject(new Error("Redis operation timed out"));
        }, CACHE_TIMEOUT);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
};

export const getCache = async (key) => {
  if (!redisClient.isReady) return null;

  try {
    const data = await withTimeout(() =>
      redisClient.get(key)
    );

    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error("Cache read failed:", error.message);
    return null;
  }
};

export const setCache = async (key, data, ttl = 60) => {
  if (!redisClient.isReady) return;

  try {
    await withTimeout(() =>
      redisClient.set(key, JSON.stringify(data), {
        EX: ttl,
      })
    );
  } catch (error) {
    console.error("Cache write failed:", error.message);
  }
};

export const deleteCache = async (key) => {
  if (!redisClient.isReady) return;

  try {
    await withTimeout(() => redisClient.del(key));
  } catch (error) {
    console.error("Cache deletion failed:", error.message);
  }
};

export const deleteCacheByPattern = async (pattern) => {
  if (!redisClient.isReady) return;

  try {
    await withTimeout(async () => {
      for await (const keys of redisClient.scanIterator({
        MATCH: pattern,
        COUNT: 100,
      })) {
        if (keys.length > 0) {
          await redisClient.unlink(keys);
        }
      }
    });
  } catch (error) {
    console.error("Cache invalidation failed:", error.message);
  }
};