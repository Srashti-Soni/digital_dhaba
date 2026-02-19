import api from "./api";

export const getCart = () => api.get("/api/cart");

export const addCartItem = ({ foodId, quantity }) =>
  api.put("/api/cart/add", { foodId, quantity });

export const updateCartItem = ({ cartItemId, quantity }) =>
  api.put("/api/cart-item/update", { cartitemId: cartItemId, quantity });

export const removeCartItem = (cartItemId) =>
  api.delete(`/api/cart-item/${cartItemId}/remove`);

export const clearCart = () =>
  api.put("/api/cart/clear");
