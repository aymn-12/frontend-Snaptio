import axios from "axios";

let refreshPromise: Promise<any> | null = null;

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (typeof document !== "undefined") {
    const csrf = document.cookie
      .split("; ")
      .find((c) => c.startsWith("csrf-token="))
      ?.split("=")[1];
    if (csrf) config.headers["X-CSRF-Token"] = csrf;
    
    const token = localStorage.getItem("token");
    if (token) config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    if (err.response?.status === 401 && !err.config._retry && err.config.url !== "/auth/refresh-token") {
      err.config._retry = true;
      try {
        if (!refreshPromise) {
          refreshPromise = api.post("/auth/refresh-token").finally(() => { refreshPromise = null; });
        }
        const refreshRes = await refreshPromise;
        if (refreshRes.data.token) {
          localStorage.setItem("token", refreshRes.data.token);
        }
        return api(err.config);
      } catch {
        // Let the components handle the 401 error
      }
    }
    return Promise.reject(err);
  }
);

export default api;
