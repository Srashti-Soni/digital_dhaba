import api from "./api";

export const login = (credentials) => api.post("/api/auth/signin", credentials);

export const register = (payload) => api.post("/api/auth/signup", payload);

