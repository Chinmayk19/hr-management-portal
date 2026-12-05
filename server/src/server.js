import { env } from "./config/env.js";
import connectDB from "./config/db.js";
import { connectRedis } from "./config/redis.js";

const startServer = async () => {
  await connectDB();
  await connectRedis();

  const { default: app } = await import("./app.js");

  app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exit(1);
});