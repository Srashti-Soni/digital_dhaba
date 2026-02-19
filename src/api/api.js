import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080",
  withCredentials: false, // Changed to false for CORS compatibility
});

// Attach token to every request (except login/register)
api.interceptors.request.use(
  (config) => {
    // Don't add token to public endpoints
    if (!config.url.includes("/auth/signin") && !config.url.includes("/auth/signup")) {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Removed automatic redirect on 401 to prevent unwanted logouts
    // if (error.response?.status === 401 && !error.config.url.includes("/auth/")) {
    //   localStorage.removeItem("token");
    //   window.location.href = "/login";
    // }
    return Promise.reject(error);
  }
);

export default api;
