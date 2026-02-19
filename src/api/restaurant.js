import api from "./api";

export const getRestaurants = () => api.get("/api/restaurants");

export const getRestaurantById = (id) => api.get(`/api/restaurants/${id}`);

export const createRestaurant = (data) =>
  api.post("/api/admin/restaurants", data);

export const updateRestaurant = (id, data) =>
  api.put(`/api/admin/restaurants/${id}`, data);

export const deleteRestaurant = (id) =>
  api.delete(`/api/admin/restaurants/${id}`);

