import axios, { AxiosError, AxiosInstance } from "axios";
import { toast } from "sonner";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export const TOKEN_KEY = "vanshavriksh.token";

export const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (error: AxiosError<any>) => {
    const status = error.response?.status;
    const msg =
      (error.response?.data as any)?.message ||
      error.message ||
      "Request failed";

    if (status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      if (!window.location.pathname.startsWith("/admin/login")) {
        toast.error("Session expired. Please log in again.");
        window.location.href = "/admin/login";
      }
    } else if (status && status >= 500) {
      toast.error("Server error. Please try again.");
    }

    return Promise.reject(new Error(msg));
  }
);

export const resolveAsset = (url?: string | null): string | undefined => {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  return `${BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
};

export const API_BASE_URL = BASE_URL;
