import api from './axiosInstance';

export const createOrder = (data) => api.post('/orders', data);
export const fetchMyOrders = () => api.get('/orders/myorders');
export const fetchOrderById = (id) => api.get(`/orders/${id}`);
export const fetchAllOrders = () => api.get('/orders');
export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status });
