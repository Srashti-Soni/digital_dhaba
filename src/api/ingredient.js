import api from "./api";

export const getIngredientsByRestaurant = (restaurantId) =>
  api.get(`/api/admin/ingredients/restaurant/${restaurantId}`);

export const createIngredientCategory = (data) =>
  api.post("/api/admin/ingredients/category", data);

export const createIngredient = (data) =>
  api.post("/api/admin/ingredients/item", data);

