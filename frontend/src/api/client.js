import axios from "axios";
import { notification } from "antd";

const AUTH_TOKEN_KEY = "auth_token";

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const statusCode = error.response?.status;
    const requestUrl = error.config?.url || "";
    const isTokenRequest = requestUrl.includes("/auth/token/");

    if (statusCode === 401 && !isTokenRequest) {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      notification.error({
        message: "Authentication Required",
        description: "Your session is invalid or expired. Please sign in again."
      });
      if (!window.location.pathname.startsWith("/login")) {
        window.location.replace("/login");
      }
      return Promise.reject(error);
    }

    const errorMessage =
      error.response?.data?.error?.message ||
      error.response?.data?.detail ||
      error.message ||
      "Request failed.";

    notification.error({
      message: "API Error",
      description: errorMessage
    });

    return Promise.reject(error);
  }
);

export default client;
