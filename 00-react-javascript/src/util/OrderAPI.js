import axios from "../util/axios.customize";

export const createOrder = (data) => axios.post('/v1/api/orders', data)


export const getMyOrders = () => axios.get('/v1/api/orders/my')


export const getAllOrder = (status) => axios.get('/v1/api/orders', {params: {status}})


export const nextStatus = (id, currentStatus, paymentMethod) => axios.patch(`/v1/api/orders/${id}/next`, {currentStatus, paymentMethod})


export const cancelOrder = (id) => axios.delete(`/v1/api/orders/${id}`);

export const getRevenue = (days = 7) => axios.get('/v1/api/orders/revenue', {params: {days}});