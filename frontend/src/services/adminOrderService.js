import api from "./api";


const getAllOrders = async () => {
    const response = await api.get("/orders/all-orders");
    return response.data;
};

const updateOrderStatus = async (orderId, status) => {
    const response = await api.put(`/orders/${orderId}/status`, {status});
    return response.data;
};

export { getAllOrders, updateOrderStatus };

