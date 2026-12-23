import api from "./axios";

export const getAllProductsAdmin = () => api.get("/products/admin/all");
export const createProduct = (formData) => api.post("/products", formData);
export const updateProduct = (id, formData) => api.put(`/products/${id}`, formData);
export const updateProductStatus = (id, data) => api.patch(`/products/${id}/status`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);