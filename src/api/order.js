import api from "./api";

// User-side orders
export const getUserOrders = () => api.get("/api/order/user");

export const createOrder = (data) => api.post("/api/order", data);

// Admin-side orders
export const getAdminOrders = (id) =>
  api.get(`/api/admin/order/restaurant/${id}`);


export const updateAdminOrderStatus = (orderId, status) =>
  api.put(`/api/admin/orders/${orderId}/${status}`);

