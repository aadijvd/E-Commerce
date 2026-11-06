import api from "./api";


const createProduct = async (productData) => {
  const response = await api.post("/products", productData);
  return response.data;
};

const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

const getDescription = async (productData) => {
  const response = await api.post("/products/generate-description", productData);
  return response.data;
};

export { createProduct, updateProduct, deleteProduct, getDescription };
