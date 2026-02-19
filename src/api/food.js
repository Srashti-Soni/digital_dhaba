import api from "./api";

export const getFoods = (restaurantId) =>
  api.get(`/api/foods/restaurant/${restaurantId}`);


export const searchFoods = (query) =>
  api.get("/api/foods/search", { params: { query } });

export const getFoodsByRestaurant = (restaurantId) =>
  api.get(`/api/foods/restaurant/${restaurantId}`);

export const createFood = (data) => api.post("/api/admin/foods", data);

export const updateFood = (id, data) =>
  api.put(`/api/admin/foods/${id}`, data);

export const deleteFood = (id) => api.delete(`/api/admin/foods/${id}`);

