import axios from "axios";
import { env } from "../config/env";
import { getToken } from "../features/auth/utils/token";

const api = axios.create({
  baseURL: env.API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;