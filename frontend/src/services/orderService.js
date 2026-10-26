import api from "./api";

const createOrder = async (orderData) => {
    const response = await api.post("/orders", orderData);
    return response.data;
};

const getOrders = async () => {
  const response = await api.get("/orders");
  return response.data;
};

export {createOrder, getOrders};