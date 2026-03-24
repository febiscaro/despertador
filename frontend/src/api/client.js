import axios from "axios";
import { clearSession, getAccessToken, getRefreshToken, getSession, setSession } from "../utils/session";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

let refreshingPromise = null;

api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

async function refreshAccessToken() {
  const refresh = getRefreshToken();
  if (!refresh) {
    throw new Error("No refresh token available");
  }

  const response = await axios.post(
    `${import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api"}/auth/refresh/`,
    { refresh },
    { headers: { "Content-Type": "application/json" } }
  );

  const session = getSession();
  setSession({
    ...session,
    access: response.data.access,
    refresh: response.data.refresh || refresh,
  });

  return response.data.access;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        refreshingPromise = refreshingPromise || refreshAccessToken();
        const newAccess = await refreshingPromise;
        refreshingPromise = null;
        originalRequest.headers.Authorization = `Bearer ${newAccess}`;
        return api(originalRequest);
      } catch (refreshError) {
        refreshingPromise = null;
        clearSession();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;
