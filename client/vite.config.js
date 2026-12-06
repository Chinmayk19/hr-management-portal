import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  devtools: {
    apply: "serve",
  },

  plugins: [react(), tailwindcss()],

  test: {
    environment: "jsdom",
    env: {
      VITE_API_URL: "http://localhost:5000/api",
    },
    globals: false,
    setupFiles: ["./src/test/setup.js"],

    include: ["src/**/*.{test,spec}.{js,jsx}"],

    clearMocks: true,
    restoreMocks: true,

    coverage: {
      provider: "v8",

      reporter: ["text", "html", "json-summary"],

      include: ["src/**/*.{js,jsx}"],

      exclude: ["src/test/**", "src/**/*.test.{js,jsx}", "src/**/*.spec.{js,jsx}", "src/main.jsx"],

      reportsDirectory: "./coverage",
    },
  },
});
