import api from "./api";

const getProducts = async ({
  keyword = "",
  category = "",
  page = 1,
  limit = 6,
} = {}) => {

  // config params
  const params = new URLSearchParams();

  if(keyword.trim()) params.set("keyword", keyword);
  if(category) params.set("category", category);

  params.set("page", page);
  params.set("limit", limit);

  const response = await api.get(`/products?${params.toString()}`);
  return response.data;
};

const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};


export { getProducts, getProductById };
