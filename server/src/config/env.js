import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),

  MONGO_URI: z
    .string()
    .min(1)
    .refine(
      (uri) =>
        uri.startsWith("mongodb://") ||
        uri.startsWith("mongodb+srv://"),
      {
        message: "Invalid MongoDB connection URI",
      }
    ),

  REDIS_URL: z.url().refine(
    (url) =>
      url.startsWith("redis://") ||
      url.startsWith("rediss://"),
    {
      message: "Invalid Redis connection URL",
    }
  ),

  JWT_SECRET: z.string().min(32),

  JWT_EXPIRES_IN: z.string().regex(/^[1-9]\d*[smhd]$/),

  CLIENT_URL: z.url().refine(
    (url) => {
      const parsed = new URL(url);
      return ["http:", "https:"].includes(parsed.protocol) &&
        parsed.origin === url;
    },
    {
      message: "CLIENT_URL must be a valid HTTP or HTTPS origin",
    }
  ),
}).refine(
  (data) =>
    data.NODE_ENV !== "production" ||
    data.REDIS_URL.startsWith("rediss://"),
  {
    message: "Production Redis must use TLS (rediss://)",
    path: ["REDIS_URL"],
  }
);

const result = envSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment configuration:");

  result.error.issues.forEach((issue) => {
    console.error(`${issue.path.join(".")}: ${issue.message}`);
  });

  process.exit(1);
}

export const env = result.data;