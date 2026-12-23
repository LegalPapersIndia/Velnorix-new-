import api from "./axios";

export const getStats = () => api.get("/dashboard/stats");

// Applications
export const getApplications = (params) => api.get("/applications", { params });
export const updateApplication = (id, data) => api.patch(`/applications/${id}`, data);
export const deleteApplication = (id) => api.delete(`/applications/${id}`);
export const downloadApplicationCv = (id) =>
  api.get(`/applications/${id}/cv`, { responseType: "blob" });

// Enquiries
export const getEnquiries = (params) => api.get("/enquiries", { params });
export const updateEnquiry = (id, data) => api.patch(`/enquiries/${id}`, data);
export const deleteEnquiry = (id) => api.delete(`/enquiries/${id}`);

// Orders
export const getOrders = (params) => api.get("/orders", { params });
export const updateOrder = (id, data) => api.patch(`/orders/${id}`, data);
export const deleteOrder = (id) => api.delete(`/orders/${id}`);